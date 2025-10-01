import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { surveySchema } from "../utils/SurveySchena";
import { getSurveyData, addSurveyData } from "../utils/localStorange";
import FormHeader from "../components/FormHeader";
import TextInput from "../components/TextInput";
import RadioGroup from "../components/RadioGroup";
import CheckboxGroup from "../components/CheckboxGroup";

/**
 * @param {object} props
 * @param {function} props.onSubmit - Callback yang dipanggil saat form berhasil disubmit
 * @returns {JSX.Element} Komponen form survei
 */

const SurveyForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(surveySchema),
    defaultValues: {
      nama: "",
      umur: "",
      jeniskelamin: "",
      perokok: "",
      rokokApa: [],
    },
  });

  useEffect(() => {
    const data = getSurveyData();
    if (data.length > 0) {
      reset(data[data.length - 1]); 
    }
  }, [reset]);

  const handleFormSubmit = (data) => {
    const updatedData = addSurveyData(data); 
    onSubmit(updatedData); 
    reset(); 
  };

  return (
    <div className="min-h-screen bg-gray-300 py-4">
      <div className="flex flex-col items-center mx-4">
        <FormHeader />
        <div className="w-full max-w-2xl">
          <TextInput
            label="Siapa nama anda?"
            id="input-name"
            type="text"
            register={register("nama")}
            error={errors.nama?.message}
          />
          <TextInput
            label="Berapa umur anda?"
            id="input-umur"
            type="number"
            register={register("umur")}
            error={errors.umur?.message}
          />
          <RadioGroup
            label="Apa jenis kelamin anda?"
            name="jeniskelamin"
            options={[
              { value: "Laki laki", label: "Laki laki" },
              { value: "Perempuan", label: "Perempuan" },
            ]}
            register={register}
            error={errors.jeniskelamin?.message}
          />
          <RadioGroup
            label="Apakah anda seorang perokok?"
            name="perokok"
            options={[
              { value: "YA", label: "Ya" },
              { value: "TIDAK", label: "Tidak" },
            ]}
            register={register}
            error={errors.perokok?.message}
          />
          <CheckboxGroup
            label="Jika Anda perokok, rokok apa yang Anda pernah coba?"
            name="rokokApa"
            options={[
              { value: "Gudang Garam Filter", label: "Gudang Garam Filter" },
              { value: "Lucky Strike", label: "Lucky Strike" },
              { value: "Marlboro", label: "Marlboro" },
              { value: "Esse", label: "Esse" },
            ]}
            register={register}
          />
          <div className="flex justify-between items-center max-w-2xl w-full mt-6 mb-8">
            <button
              onClick={handleSubmit(handleFormSubmit)}
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-md text-sm font-semibold cursor-pointer hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Mengirim..." : "Kirim"}
            </button>
            <button
              type="button"
              onClick={() => reset()}
              className="bg-gray-500 text-white px-5 py-2.5 rounded-md text-sm font-semibold cursor-pointer hover:bg-gray-600 transition-all shadow-md hover:shadow-lg"
            >
              Kosongkan formulir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyForm;
