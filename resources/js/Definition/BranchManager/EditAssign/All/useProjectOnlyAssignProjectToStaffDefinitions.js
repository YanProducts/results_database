import { useForm } from "@inertiajs/react";
import React from "react";

export default function useProjectOnlyAssignProjectToStaffDefinitions({}) {
      // フォーム
      const { data, setData, post,transform, processing, errors,clearErrors, reset}=useForm();

       // バリデーションを表示させるか
      const [validationHidden,setValidationHidden]=React.useState(false); //初期は表示させる(hiddenにさせない)

      // ページの横幅
      const [pageMinWidth,pageMaxWidth]=["min-w-120","max-w-300"];

    return {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,pageMinWidth,pageMaxWidth};
}
