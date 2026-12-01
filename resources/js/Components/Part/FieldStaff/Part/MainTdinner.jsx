import React from "react";
import WriteReportContext from "../../../../Contexts/FieldStaffs/useWriteReportContexts"

export default function MainTdInner({isConfirm,onAssignedInputChange,identifier,mainProjectName,trIndex,indexInMaps,index,inputValues,inputRefs,onInputKeyDown,processing,fromSimpleFlag,changedData}){

    // 編集かどうかとLaravelから送信のデータ(結果のデフォルト表示に使用)//この時点では日付のデータに変換されている
    const {isEdit=false,projectOnlyFlag}=React.useContext(WriteReportContext);


    // keyDownイベントは現時点では実装されていない。後日、意見を考えて実装検討
    return(
        (!isConfirm && !processing ) ?
        <input className={`w-full text-right ${(isEdit && changedData?.[mainProjectName]?.[identifier]?.includes("main") )? "bg-lime-300 border-green-300 border-2 font-extrabold text-green-950" : ""}`} onChange={(e)=>onAssignedInputChange({e,identifier,mainProjectName,trIndex,indexInMaps,index})} onKeyDown={(e)=>onInputKeyDown(e,mainProjectName,trIndex,indexInMaps,index)} value={inputValues?.[mainProjectName]?.[identifier]?.["main"] ?? ""}  ref={(el)=>
        {
            // 作成されていない時は作成
            if (!inputRefs.current[mainProjectName]) {
                inputRefs.current[mainProjectName] = {}
            }
            if (!inputRefs.current[mainProjectName][trIndex]) {
                inputRefs.current[mainProjectName][trIndex] = {}
            }
            if (!inputRefs.current[mainProjectName][trIndex][indexInMaps]) {
                inputRefs.current[mainProjectName][trIndex][indexInMaps] = {}
            }
            inputRefs.current[mainProjectName][trIndex][indexInMaps][0]=el
        }}/>
        :
    // 確認用(地図からのみ記入されている場合は全町確認は不要)
    // inputvalsに当該データがあるものは記入、ないものは編集の際に「データあり→空白」に変更されたものは0にする
   (inputValues?.[mainProjectName]?.[identifier]?.["main"] || (isEdit && (changedData?.[mainProjectName]?.[identifier] ?? []).includes("main") ? 0 :  (!fromSimpleFlag && !projectOnlyFlag) ? "未記入" : "-"))
    )
}
