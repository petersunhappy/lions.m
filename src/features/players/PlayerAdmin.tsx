async function handleUploadPhoto(e: React.ChangeEvent<HTMLInputElement>, playerId: string) {
  const file = e.target.files?.[0];
  if (!file) return;

  const { data, error } = await supabase.storage.from("players").upload(`photos/${playerId}-${file.name}`, file);

  if (error) {
    console.error(error);
    toast.error("Erro ao enviar foto");
    return;
  }

  const publicUrl = supabase.storage.from("players").getPublicUrl(data.path).data.publicUrl;

  await supabase.from("players").update({ photo_url: publicUrl }).eq("id", playerId);
  toast.success("Foto atualizada!");
}
