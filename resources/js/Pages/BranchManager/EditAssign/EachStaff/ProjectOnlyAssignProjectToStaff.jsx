import Layout from "../../../../Layout/Layout";
import { RoleLayout } from "../../../../Layout/RoleLayout";
import BasePageHeader from "../../../../Components/Common/BasePageHeader";
import BaseLinkLine from "../../../../Components/Common/BaseLinkLine";
import ViewValidationErrors from "../../../../Components/Common/ViewValidationErrors";
import useProjectOnlyAssignProjectToStaffDefinitions from "../../../../Definition/BranchManager/EditAssign/EachStaff/useProjectOnlyAssignProjectToStaffDefinitions";
import useProjectOnlyAssignProjectToStaffActions from "../../../../Action/BranchManager/EditAssign/EachStaff/useProjectOnlyAssignProjectToStaffActions";
import checkProjectOnlyAssignProjectToStaffProps from "../../../../Support/ConfirmProps/BranchManager/EditAssign/EachStaff/checkProjectOnlyAssignProjectToStaffProps";


export default function ProjectOnlyAssignProjectToStaff({ prefix, what, type }) {

    // propsの確認
    checkProjectOnlyAssignProjectToStaffProps({})

    // 定義セット
    const {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,pageMinWidth,pageMaxWidth} = useProjectOnlyAssignProjectToStaffDefinitions({});

    // 動き
    const {} = useProjectOnlyAssignProjectToStaffActions({data,setData,transform,post,errors,clearErrors,setValidationHidden});

    return (
        <Layout title={`${what}-${type}`}>
            <RoleLayout prefix={prefix}>

                {/* ページのタイトル */}
                <BasePageHeader {...{what,type,pageMinWidth,pageMaxWidth}}/>

                {/* バリデーションエラー */}
                <ViewValidationErrors {...{errors,validationHidden, minWidth:pageMinWidth, maxWidth:pageMaxWidth}}/>


                {/* ページ内容 */}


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
