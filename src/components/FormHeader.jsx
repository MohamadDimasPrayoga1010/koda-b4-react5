import { Mail, CloudCheck } from "lucide-react";

const FormHeader = () => {
  return (
    <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="border-t-8 border-blue-600">
        <h1 className="text-xl font-medium p-4">Form Survey Perokok</h1>
        <div className="border-t border-gray-300"></div>
        <div className="p-4">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <p className="text-xs font-bold">
                mohamaddimasprayoga89@gmail.com
              </p>
              <a href="#" className="text-xs text-blue-600 hover:underline">
                Ganti akun
              </a>
            </div>
            <i className="text-gray-600">
              <CloudCheck className="w-4 h-4"/>
            </i>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <i className="text-sm">
              <Mail className="w-4 h-4" />
            </i>
            <p className="text-xs">Tidak dibagikan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormHeader;
