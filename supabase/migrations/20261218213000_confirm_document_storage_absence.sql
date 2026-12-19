CREATE OR REPLACE FUNCTION public.mpid_finalize_document_delete(p_document_id uuid, p_storage_path text)
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO ''
AS $function$
DECLARE d public.mpid_documents%ROWTYPE;
BEGIN
 IF auth.uid() IS NULL OR NOT public.mpid_is_admin() THEN
  RAISE EXCEPTION 'Administrator permission required' USING ERRCODE = '42501';
 END IF;
 SELECT * INTO d FROM public.mpid_documents WHERE id = p_document_id FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Document record not found'; END IF;
 IF d.storage_path IS DISTINCT FROM p_storage_path
    OR d.storage_path IS NULL
    OR split_part(d.storage_path, '/', 1) <> 'projects'
    OR split_part(d.storage_path, '/', 2) <> d.project_id::text THEN
  RAISE EXCEPTION 'Document storage path mismatch';
 END IF;
 IF EXISTS (
  SELECT 1 FROM storage.objects
  WHERE bucket_id = 'mpid-manuscripts' AND name = d.storage_path
 ) THEN
  RAISE EXCEPTION 'Storage still contains this file. Document record was preserved.';
 END IF;
 INSERT INTO public.mpid_project_activity(project_id, actor_id, event_type, details)
 VALUES(d.project_id, auth.uid(), 'document_deleted',
  'Document ID: ' || d.id::text || '; filename: ' || d.file_name || '; storage path: ' || d.storage_path);
 DELETE FROM public.mpid_documents WHERE id = d.id;
END;
$function$;
