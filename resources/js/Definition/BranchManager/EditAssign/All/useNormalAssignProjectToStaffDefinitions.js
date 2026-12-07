import { useForm } from "@inertiajs/react";
import React from "react";

export default function useNormalAssignProjectToStaffDefinitions({}) {
      // フォーム
      const { data, setData, post,transform, processing, errors,clearErrors, reset}=useForm();

       // バリデーションを表示させるか
      const [validationHidden,setValidationHidden]=React.useState(false); //初期は表示させる(hiddenにさせない)



     // フォームに送信する前段階では、planIdをキーにし、スタッフIdを配列にして保存(変更がしやすいため)

     //  1人しか選択できないのに配列！？
     const [assignPlan,setAssignPlan]=React.useState({});

    // 確認表示か投稿表示か
    const [isConfirm,setIsConfirm]=React.useState(false);

    // 重複確認表示
    const [duplicatedCheck,setDuplicatedCheck]=React.useState(false);

    // 表示するメイン案件名
    const [selectedMainProject,setSelectedMainProject]=React.useState("");

    //   確認用のviewに表示するための配列//必要かチェック
    const [assignPlanForConfirmView,setAssignPlanForConfirmView]=React.useState({});

    const [showAllTowns,setShowAllTowns]=React.useState("");

    // ページの横幅
    const [pageMinWidth,pageMaxWidth]=["min-w-120","max-w-300"];

    return {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,assignPlan,setAssignPlan,isConfirm,setIsConfirm,duplicatedCheck,setDuplicatedCheck,selectedMainProject,setSelectedMainProject,assignPlanForConfirmView,setAssignPlanForConfirmView,showAllTowns,setShowAllTowns,pageMinWidth,pageMaxWidth};
}
