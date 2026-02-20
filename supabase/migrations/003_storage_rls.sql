-- ============================================================
-- Storage RLS: users can read/write only their own folder
-- Path format: uploads/{user_id}/filename.csv
-- ============================================================

-- Drop existing storage policies for uploads bucket (from 001_reports.sql)
DROP POLICY IF EXISTS "Users can upload to own folder" ON storage.objects;
DROP POLICY IF EXISTS "Users can read own uploads" ON storage.objects;

-- INSERT: user can upload only to own folder
CREATE POLICY "uploads_insert_own"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'uploads' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- SELECT: user can read only own folder
CREATE POLICY "uploads_select_own"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'uploads' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- UPDATE: user can update only own folder
CREATE POLICY "uploads_update_own"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'uploads' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- DELETE: user can delete only own folder
CREATE POLICY "uploads_delete_own"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'uploads' AND
  auth.uid()::text = (storage.foldername(name))[1]
);
