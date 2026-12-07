import SelectPartsForViewChange from "../../../Common/SelectPartsForViewChange";
import InputPageHeader from "../../../Common/InputPageHeader";
import BaseButton from "../../../Common/BaseButton";
import getProjectNameForView from "../../../../Support/BranchManager/getProjectNameForView";

// 以下は投稿の際のコンポーネントから借りる
import TownLists from "../StaffAssign/Inner/Detail/TownLists";
import TownByProjectsForExplain from "../StaffAssign/Inner/Detail/TownByProjectsForExplain";

// スタッフを割り当てる際のデータ入力ページ
export default function DataInput({what,type,date,pageMinWidth,pageMaxWidth,onSubmitBtnClick,selectedMainProject,onSelectedMainProjectChange,projectsAndTowns,staffs,assignPlan,handleAssignChangeInTowns,processing}){

    {/*console.log(projectsAndTowns); */}
    {/* これが{案件名|roundnumber:each_sets:{plan_id,address_sets,map_number,startとend},sub_sets:{案件名:[plan_id]}} */}
    // 別途、changedDataが必要



 // その日のprojectnameとroundNumeberの配列(Object.values(dateProjectsIndex[selectedDate]))を[{キー用:表示用},{キー用:表示用},{キー用:表示用}...]のオブジェクトに変換したもの
 //  キーはそのままprojectName|roundNumberで、表示はprojectName|roundNumber:その日の中で何番目か
 //  その日の中で何番目かはroundNumberの値ではなく日によって変更するため、日に合わせた取得が必要
//  キーはそのまま使いたいので構造は変化させない
const projectsWithRoundNumberObject=getProjectNameForView(Object.keys(projectsAndTowns))

 return(
    <>

    {/* タイトル */}
    <InputPageHeader what={what} type={type} minWidth={pageMinWidth} maxWidth={pageMaxWidth} inputWhat="以下"/>

    {/* 投稿フォーム */}
    <form onSubmit={onSubmitBtnClick} className={`${pageMinWidth} ${pageMaxWidth} mx-auto`}>
             <div className={`base_frame base_backColor md:p-3 sm:p-2 p-0 border-2 border-black rounded-sm mb-5 max-w-150`}>

                {/* 日付:編集の場合は固定 */}
                <div className={`flex items-center base_frame ${minWidth} ${maxWidth} mx-auto my-3`}>
                            <span className={`inline-block ${prefixPercent} w-[40%] text-right`}>日付：</span>
                            <span className={`w-[60%] text-left font-bold`}>{new Date(date).toLocaleDateString("ja-JP", {month: "long",day: "numeric"})}</span>
                </div>

                {/* メイン案件名(クリックすれば「MapNo選択⇨必要なら修正」or「町目リストから直接」の項目開く) */}
                <SelectPartsForViewChange value={selectedMainProject} onChange={onSelectedMainProjectChange} prefix={"メイン案件名："} keyValueSets={projectsWithRoundNumberObject} disabled={false} opacity="opacity-100"/>

                {/* この日のメイン案件名と町目リストの大雑把な一覧 */}
                {/* projectsWithRoundNumberObjectに案件名とroundnumberのセットが入り、projectsAndTownsにプロジェクトごとの一覧が入る */}
                <TownByProjectsForExplain {...{projectsWithRoundNumberObject,projectsAndTowns,pageMinWidth}} />


              </div>

            {/* 振り分けは町目リストからのみ行う */}
            <TownLists projectsAndTowns={projectsAndTowns} selectedDate={date} selectedMainProject={selectedMainProject} assignPlan={assignPlan} staffs={staffs} handleAssignChangeInTowns={handleAssignChangeInTowns}/>

            {/* 提出ボタン */}
            <BaseButton processing={processing} disabled={Object.keys(assignPlan).length == 0}/>

        </form>
     </>
    )
}
