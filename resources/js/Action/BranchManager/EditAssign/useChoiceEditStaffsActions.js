import React from "react";
import { route } from "ziggy-js";
import useDisappearValidation from "../../../Share/useDisappearValidation";
import useClearErrors from "../../../Share/useClearErrors";

export default function useChoiceEditStaffsActions({data,setData,post,transform,errors,clearErrors,setValidationHidden,choicedStaff,setChoicedStaff,choicedPattern,setChoicedPattern}) {

    //エラー自体の削除
    useClearErrors({errors,clearErrors})

    // 編集するスタッフの変更
    const onChoicedStaffChange=(e)=>{
        const targetValue=e.currentTarget.value;
        setChoicedStaff(targetValue);
    }

    // 編集する形式の変更
    const onChoicedPattenChange=(e)=>{
        const targetValue=e.currentTarget.value;
        setChoicedPattern(targetValue);
    }


    // スタッフ決定の送信ボタンが押された時
    const onDecideEditStaffAndPattern=()=>{
        if(!choicedStaff || !choicedPattern){
            alert("編集スタッフもしくは編集パターンのどちらかが入力できておりません");
            return;
        }
        const newData={...data,"staffs":choicedStaff,"pattern":choicedPattern}
        setData(newData);
        transform(()=>newData);
        post(route("branch_manager.decide_assign_edit_staff"));
    }


    return {onChoicedStaffChange,onChoicedPattenChange,onDecideEditStaffAndPattern};
}
