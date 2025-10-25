import { fakerEN_US as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
);

const seedCursos = async (num) => {
  const log = (tablaName, error) => {
    console.error(`Error en la tabla '${tablaName}': ${error.message}`);
    process.exit(1);
  };

  const mensaje = (stepMenssage) => {
    console.log(stepMenssage);
  };

  const cursos = [];

  for (let i = 0; i < num; i++) {
    cursos.push({
      titulo: faker.lorem.words(3),
      descripcion: faker.lorem.sentence(),
      estado: faker.helpers.arrayElement(["activo", "inactivo", "en revisión"]),
      duracion: faker.number.int({ min: 10, max: 100 }), // horas
      categoria: faker.helpers.arrayElement([
        "Programación",
        "Diseño",
        "Marketing",
        "Ciencia de Datos",
      ]),
    });
  }

  const { data, error } = await supabase.from("cursos").insert(cursos).select("id");
  if (error) return log("cursos", error);
  mensaje("✅ Datos de cursos enviados correctamente");
  return data;
};

const enviarDatos = async (num) => {
  await seedCursos(num);
};

const num = 50;
enviarDatos(num);
