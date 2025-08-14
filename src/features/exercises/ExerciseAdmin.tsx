import ExerciseAdmin from "./features/exercises/ExerciseAdminMock";


// //async function handleAddExercise(e: React.FormEvent) {
//   e.preventDefault();
//   if (!title || !description) {
//     toast.error("Preencha todos os campos");
//     return;
//   }

//   const { error } = await supabase.from("exercises").insert([
//     { title, description, created_at: new Date() }
//   ]);

//   if (error) {
//     console.error(error);
//     toast.error("Erro ao adicionar exercício");
//   } else {
//     toast.success("Exercício adicionado!");
//     setTitle("");
//     setDescription("");
//     fetchExercises();
//   }
// }
// //