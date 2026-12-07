import Layout from "../../../Layout/Layout";
import { RoleLayout } from "../../../Layout/RoleLayout";
import BaseLinkLine from "../../../Components/Common/BaseLinkLine";
import BasePageHeader from "../../../Components/Common/BasePageHeader";
import ViewValidationErrors from "../../../Components/Common/ViewValidationErrors";
import useChoiceEditStaffsDefinitions from "../../../Definition/BranchManager/EditAssign/useChoiceEditStaffsDefinitions";
import useChoiceEditStaffsActions from "../../../Action/BranchManager/EditAssign/useChoiceEditStaffsActions";
import checkChoiceEditStaffsProps from "../../../Support/ConfirmProps/BranchManager/EditAssign/checkChoiceEditStaffsProps";
import DoubleSelectParts from "../../../Components/Common/DoubleSelectParts";


export default function ChoiceEditStaffs({ prefix, what, type,date,staffs,all }) {

    // propsの確認
    checkChoiceEditStaffsProps({})

    // 定義セット
    const {data, setData, post, transform,processing, errors,clearErrors, reset,validationHidden,setValidationHidden,choicedStaff,setChoicedStaff,choicedPattern,setChoicedPattern,pageMinWidth,pageMaxWidth} = useChoiceEditStaffsDefinitions({date});

    // 動き
    const {onChoicedStaffChange,onChoicedPattenChange,onDecideEditStaffAndPattern} = useChoiceEditStaffsActions({data,setData,post,transform,errors,clearErrors,setValidationHidden,choicedStaff,setChoicedStaff,choicedPattern,setChoicedPattern});

    return (
        <Layout title={`${what}-${type}`}>
            <RoleLayout prefix={prefix}>

                {/* ページのタイトル */}
                <BasePageHeader {...{what,type,pageMinWidth,pageMaxWidth}}/>

                {/* バリデーションエラー */}
                <ViewValidationErrors {...{errors,validationHidden, minWidth:pageMinWidth, maxWidth:pageMaxWidth}}/>

                <form onSubmit={onDecideEditStaffAndPattern} className="base_frame base_backColor border-2 border-black rounded-xl">
                    <div className="base_frame font-bold text-xl text-center">{date.getMonth()+"月"+date.getDays()+"日"}</div>
                    <div  className="base-backColor font-bold text-xl text-center">編集するスタッフを選んでください</div>

                    <DoubleSelectParts {...{prefix,minWidth:pageMinWidth,maxWidth:pageMaxWidth,name1:"staffs","name2":"pattern",value1:choicedStaff,value2:choicedPattern,onChange1:onChoicedStaffChange,onChange2:onChoicedPattenChange,keyValueSets1:{...staffs,...(all ? {"all":"全員"} : null)},keyValueSets2:{"town":"全員(町ごと)","map":"全員(地図ごと)","projectOnly":"全員(案件ごと)"} }}/>

                    <BaseButton {...{processing,disabled:(!choicedStaff || !choicedPattern),minWidth:{pageMinWidth},maxWidth:{pageMaxWidth}}}/>

                </form>


                {/* リンク */}
                <div className="mt-1">
                    <BaseLinkLine
                        routeName={`${prefix}.top_page`}
                        what="営業担当のトップ"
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
