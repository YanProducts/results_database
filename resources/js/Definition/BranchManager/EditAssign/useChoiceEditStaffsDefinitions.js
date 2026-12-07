import { useForm } from "@inertiajs/react";
import React from "react";

export default function useChoiceEditStaffsDefinitions({date}) {
      // フォーム
      const { data, setData, post, transform,processing, errors,clearErrors, reset}=useForm({
        "date":date,
        "staff":null
      });

       // バリデーションを表示させるか
      const [validationHidden,setValidationHidden]=React.useState(false); //初期は表示させる(hiddenにさせない)

     // 現在選択中のスタッフ
     const [choicedStaff,setChoicedStaff]=React.useState(null);

     const [choicedPattern,setChoicedPattern]=React.useState(null);

     // ページの横幅
     const [pageMinWidth,pageMaxWidth]=["min-w-120","max-w-300"];

     return {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,choicedStaff,setChoicedStaff,choicedPattern,setChoicedPattern,pageMinWidth,pageMaxWidth};
}
