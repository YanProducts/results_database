import Layout from "../../../../Layout/Layout";
import { RoleLayout } from "../../../../Layout/RoleLayout";
import BasePageHeader from "../../../../Components/Common/BasePageHeader";
import BaseLinkLine from "../../../../Components/Common/BaseLinkLine";
import ViewValidationErrors from "../../../../Components/Common/ViewValidationErrors";
import useSimpleAssignProjectToStaffDefinitions from "../../../../Definition/BranchManager/EditAssign/EachStaff/useSimpleAssignProjectToStaffDefinitions";
import useSimpleAssignProjectToStaffActions from "../../../../Action/BranchManager/EditAssign/EachStaff/useSimpleAssignProjectToStaffActions";
import checkSimpleAssignProjectToStaffProps from "../../../../Support/ConfirmProps/BranchManager/EditAssign/EachStaff/checkSimpleAssignProjectToStaffProps";


export default function SimpleAssignProjectToStaff({ prefix, what, type }) {

    // propsの確認
    checkSimpleAssignProjectToStaffProps({})

    // 定義セット
    const {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,pageMinWidth,pageMaxWidth} = useSimpleAssignProjectToStaffDefinitions({});

    // 動き
    const {} = useSimpleAssignProjectToStaffActions({data,setData,transform,post,errors,clearErrors,setValidationHidden});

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
