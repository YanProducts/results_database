// 営業所担当における報告書の編集
// 幾つかのパーツは現場スタッフの報告書記入のところを使う
import Layout from "../../../Layout/Layout";
import { RoleLayout } from "../../../Layout/RoleLayout";
import BaseLinkLine from "../../../Components/Common/BaseLinkLine";
import ReportDataInput from "../../../Components/Part/FieldStaff/ReportDataInput"; //field_staffで使用している報告書記入のサンプル
import ReportConfirm from "../../../Components/Part/FieldStaff/ReportConfirm"; //field_staffで使用している報告書の確認
import useWriteOrEditReportViewData from "../../../Computed/Share/useWriteOrEditReportViewData"; //field_staffと共同で使用している
import WriteReportContext from "../../../Contexts/FieldStaffs/useWriteReportContexts";//field_staffで使用しているcontext
import useEditReportDefinitions from "../../../Definition/BranchManager/ReportManagement/useEditReportDefinitions";
import useEditReportActions from "../../../Action/BranchManager/ReportManagement/useEditReportActions";

export default function EditReport({what,type,prefix,staff,dateSet,assignWithRecords,projectOnlyFlag}){


// やることは１通常盤の編集確認、２案件版のどこでエラーが生じているかの確認
console.log(projectOnlyFlag)


    // assignWithRecordsキーのプロジェクト名はsameProjectFlagなども想定済みのもの
    const {data, setData, post, processing, errors,clearErrors, reset,isConfirm,setIsConfirm,issuedCount,setIssuedCount,returnedCount,setReturnedCount,inputValues, setInputValues,inputRefs,choicedMap,setChoicedMap,choiceFinishedMapProjectLists,setChoiceFinishedMapProjectLists,pageMinWidth,pageMaxWidth,isBigMedia,setIsBigMedia,defaultInputValues,date,changedData,setChangedData}=useEditReportDefinitions({prefix,staff,dateSet,assignWithRecords,projectOnlyFlag});

    const {onIssuedOrReturnedCountsChange,onAssignedInputChange,onStartOverClick,onInputKeyDown,onSetOtherProjectToSameValueClick,onMapNumberChange,onMapNumberChoiceDecide,onMapNumberChoiceReset,onSubmitBtnClick,onConfirmOkClick,onConfirmCancelClick}=useEditReportActions({prefix,errors,date,assignWithRecords,inputValues,setInputValues,inputRefs,changedData,setChangedData,setIssuedCount,setReturnedCount,choicedMap,setChoicedMap,choiceFinishedMapProjectLists,setChoiceFinishedMapProjectLists,setIsConfirm,data,setData,post,isBigMedia,setIsBigMedia,clearErrors,projectOnlyFlag,defaultInputValues});

    //テーブルのUIや変数などに必要な要素の取得(依存配列が変化しなければ再計算されない)
    const [tableSets,differenceExists]=useWriteOrEditReportViewData({assignDataToStaff:assignWithRecords,selectedDate:date,inputValues,issuedCount,returnedCount,isBigMedia});

    return(
    <WriteReportContext.Provider value={{onSetOtherProjectToSameValueClick,isBigMedia,isEdit:true,projectOnlyFlag,choiceFinishedMapProjectLists,choicedMap,onMapNumberChange,onMapNumberChoiceDecide,onMapNumberChoiceReset}}>

    <Layout title={`${what}-${type}`}>
     <RoleLayout prefix={prefix}>

        {/* 確認か入力か */}
        {!isConfirm ?
        <ReportDataInput {...{what,type,pageMinWidth,pageMaxWidth,staff:"No"+staff,issuedCount,returnedCount,onIssuedOrReturnedCountsChange,setIssuedCount,setReturnedCount,
        dateSet,assignDataToStaff:assignWithRecords,inputValues,inputRefs,onAssignedInputChange,onInputKeyDown,tableSets,onSubmitBtnClick,differenceExists,errors,processing,isConfirm,changedData,fromSimpleFlag:true,selectedDate:date,onSelectedDateChange:()=>{},onStartOverClick,projectOnlyFlag}} />
        :
        <ReportConfirm {...{what,type,pageMaxWidth,pageMinWidth,data,assignWithRecords,issuedCount,returnedCount,inputRefs,inputValues,onAssignedInputChange,onConfirmOkClick,onConfirmCancelClick,tableSets,errors,processing,isConfirm,fromSimpleFlag:true,changedData}}/>
        //簡易表示型でなければ提出時に項目確認が増えるが、編集では様々なパターンに対応すべきなのでそれで良い
        }
    {/* リンク */}
      <div className="mt-1">

        {prefix=="branch_manager" ?
        // 営業所担当の場合はトップへ
        <BaseLinkLine routeName={`${prefix}.top_page`} minWidth={pageMinWidth} maxWidth={pageMaxWidth} what="営業所担当のトップ"/>
        :
        // 現場担当の場合は元に戻る
        <BaseLinkLine routeName={`${prefix}.overview_reports`} minWidth={pageMinWidth} maxWidth={pageMaxWidth} what="確認一覧"/>
}

        <BaseLinkLine routeName={`${prefix}.logout`} minWidth={pageMinWidth} maxWidth={pageMaxWidth} what="ログアウト"/>
      </div>

      <p>　</p>

     </RoleLayout>
    </Layout>
  </WriteReportContext.Provider>
    )
}
