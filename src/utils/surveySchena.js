import * as yup from "yup";

export const surveySchema = yup.object().shape({
  nama: yup
    .string()
    .required("Nama wajib diisi")
    .min(2, "Nama minimal 2 karakter"),
  umur: yup
    .number()
    .required("Umur wajib diisi")
    .positive("Umur harus positif")
    .integer("Umur harus bilangan bulat")
    .min(1, "Umur minimal 1 tahun")
    .max(150, "Umur maksimal 150 tahun"),
  jeniskelamin: yup.string().required("Jenis kelamin wajib dipilih"),
  perokok: yup.string().required("Status perokok wajib dipilih"),
  rokokApa: yup.array().of(yup.string()),
});
