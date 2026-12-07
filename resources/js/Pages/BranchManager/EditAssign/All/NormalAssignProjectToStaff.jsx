import Layout from "../../../../Layout/Layout";
import { RoleLayout } from "../../../../Layout/RoleLayout";
import BasePageHeader from "../../../../Components/Common/BasePageHeader";
import BaseLinkLine from "../../../../Components/Common/BaseLinkLine";
import ViewValidationErrors from "../../../../Components/Common/ViewValidationErrors";
import useNormalAssignProjectToStaffDefinitions from "../../../../Definition/BranchManager/EditAssign/All/useNormalAssignProjectToStaffDefinitions";
import useNormalAssignProjectToStaffActions from "../../../../Action/BranchManager/EditAssign/All/useNormalAssignProjectToStaffActions";
import checkNormalAssignProjectToStaffProps from "../../../../Support/ConfirmProps/BranchManager/EditAssign/All/checkNormalAssignProjectToStaffProps";
import DataInput from "../../../../Components/Part/BranchManager/EditAssign/DataInput";
import DataConfirm from "../../../../Components/Part/BranchManager/EditAssign/DataConfirm";


export default function NormalAssignProjectToStaff({ prefix, what, type,date,projectsAndTowns,staffs,defaultData,defaultAlerts,flash={} }) {

    // propsの確認
    checkNormalAssignProjectToStaffProps({})

    // 定義セット
    const {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,assignPlan,setAssignPlan,isConfirm,setIsConfirm,duplicatedCheck,setDuplicatedCheck,selectedMainProject,setSelectedMainProject,assignPlanForConfirmView,setAssignPlanForConfirmView,showAllTowns,setShowAllTowns,pageMinWidth,pageMaxWidth} = useNormalAssignProjectToStaffDefinitions({});

    // 動き
    const {onSelectedMainProjectChange,onShowAllTownsClick,onCloseAllTownsClick,handleAssignChangeInTowns,onSubmitBtnClick,onConfirmOkClick,onConfirmCancelClick,onDuplicatedOkClick} = useNormalAssignProjectToStaffActions({data,setData,transform,post,errors,clearErrors,projectsAndTowns,staffs,date,setShowAllTowns,setIsConfirm,flash,setDuplicatedCheck,setValidationHidden});

    return (
        <Layout title={`${what}-${type}`}>
            <RoleLayout prefix={prefix}>

                {/* ページのタイトル */}
                <BasePageHeader {...{what,type,pageMinWidth,pageMaxWidth}}/>

                {/* バリデーションエラー */}
                <ViewValidationErrors {...{errors,validationHidden, minWidth:pageMinWidth, maxWidth:pageMaxWidth}}/>


                {/* ページ内容 */}



                {!isConfirm ?
                    // データ入力用
                    <DataInput {...{what,type,date,pageMinWidth,pageMaxWidth,onSubmitBtnClick,selectedMainProject,onSelectedMainProjectChange,projectsAndTowns,staffs,assignPlan,handleAssignChangeInTowns,processing}}/>
                    :
                    // データ確認用
                    <DataConfirm {...{what,type,errors,pageMinWidth,pageMaxWidth,processing,selectedDate,onConfirmOkClick,onConfirmCancelClick,assignPlanForConfirmView,duplicatedCheck,flash,onDuplicatedOkClick}} />
                    }





                {/* リンク */}
                <div className="mt-1">
                    <BaseLinkLine
                        routeName={`${prefix}.top_page`}
                        what="トップ"
                    />
                    <BaseLinkLine
                        routeName={`${prefix}.logout`}
                        what="ログアウト"
                    />
                </div>

                <p>　</p>
            </RoleLayout>
        </Layout>
    );
}
