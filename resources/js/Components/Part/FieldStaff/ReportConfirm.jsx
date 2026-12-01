import BasePageHeader from "../../Common/BasePageHeader";
import ReportInner from "./Part/ReportInner";
import SubmitOrBackButtons from "../../Common/SubmitOrBackButtons";
import WriteReportContext from "../../../Contexts/FieldStaffs/useWriteReportContexts";

// 報告書の確認
export default function ReportConfirm({what,type,pageMaxWidth,pageMinWidth,data,assignDataToStaff,selectedDate,issuedCount,returnedCount,inputRefs,inputValues,onAssignedInputChange,onConfirmOkClick,onConfirmCancelClick,tableSets,errors,processing,isConfirm,fromSimpleFlag,changedData=[]}){

    return(
        <>
        <BasePageHeader {...{what,type,pageMaxWidth,pageMinWidth,subtitle:"以下でよろしいですか？"}}/>

        {/* /報告書テーブルの内部 */}
        <ReportInner {...{pageMinWidth,pageMaxWidth,issuedCount,returnedCount,assignDataToStaff,selectedDate,onAssignedInputChange,inputRefs,inputValues,processing,tableSets,isConfirm,fromSimpleFlag,changedData}} />

        {/* 提出もしくはやり直す(フォーム挿入が遅れた時に対応) */}
        {data &&
        <SubmitOrBackButtons minWidth={pageMinWidth} maxWidth={pageMaxWidth} processing={processing} errors={errors} onSubmitBtnClick={onConfirmOkClick} onCancelBtnClick={onConfirmCancelClick}/>
        }
        <p>　</p>

        </>
    )
}
