import React from "react";
import { route } from "ziggy-js";
import useDisappearValidation from "../../../../Share/useDisappearValidation";
import useClearErrors from "../../../../Share/useClearErrors";
import popUpPositionSeeting from "../../../../Support/Common/popUpPositionSetting";

export default function useNormalAssignProjectToStaffActions({data,setData,transform,post,errors,clearErrors,projectsAndTowns,staffs,date,setShowAllTowns,setIsConfirm,flash,setDuplicatedCheck,setValidationHidden}) {

    React.useEffect(()=>{
        alert(defaultAlert)
        // alert("町目からの編集では地図による仕分けはできないことに注意してください");
        // alert("既存データに町目ごと以外の分割が含まれるため、そのスタッフの初期データは表示しておりません");
    },[])//初回のみ

    // 確認表示になった時に実行
    React.useEffect(()=>{
        if(!isConfirm){
            return;
        }


    // データを①form用②表示で使える用の土台に変換(この段階では、スタッフも町名もIdで格納)
    // この形式を要検証
    FormatDataForFormAndView({assignPlan,staffs,projectsAndTowns,setAssignPlanForConfirmView,setData,mapMeta,selectedDate:date});


    },[isConfirm])

    // 案件の変更
    const onSelectedMainProjectChange=(e)=>{
        // useHandleProjectChange(needNumber,mapMeta,setMapMeta,setSelectedMainProject,e);
    }

    // 町目のサンプルから全てを表示するボタンがクリックされたとき
    const onShowAllTownsClick=({e,eachProjectKey})=>{
        // どの町目リストを全部載せるか
        setShowAllTowns(eachProjectKey)
        // ポップアップの場所のセット(表示はStateにセットが完了次第。先に場所のみ指定。useStateだとeが取得できない)
        popUpPositionSeeting(e,"popUpId",0,"150")
    }
    // 町目のサンプルの全て表示を閉じる
    const onCloseAllTownsClick=()=>{
        setShowAllTowns("")
    }


    //  町目にスタッフの選択が変わった時(formを伴う)
    const handleAssignChangeInTowns=(e,planId)=>{
        // useHandleAssignChangeInTowns(e,planId,selectedMainProject,setAssignPlan,mapMeta,setMapMeta,projectsAndTowns)
    }


      // 決定ボタンを押した際は確認ページを表示する
      const onSubmitBtnClick=(e)=>{
            e.preventDefault();
            setIsConfirm(true);
     }

        //   確認後OKのボタンが押されたとき
      const onConfirmOkClick=(e)=>{
          e.preventDefault();

         // 割り当てのないスタッフの確認
        const nonAssignedStaffs=Object.keys(staffs).filter(staffId=>data.allData.some(eachData=>eachData.staffId==staffId && eachData.planIds.length==0));
        if(nonAssignedStaffs.length>0 && !confirm("以下のスタッフが割り当てられていません。\nよろしいですか？\n\n" + nonAssignedStaffs.map(eachNonAssignedStaffId=>("・" + staffs[eachNonAssignedStaffId])).join("\n"))){
            return;
        }

          // データをスタッフ⇨町目リストに並び替え
          // バリデーションはlaravelに任せる(遷移しないため)
          post(route("branch_manager."));



         // 重複確認で戻ってきたとき
         if(flash?.duplicated){
            setDuplicatedCheck(true)
        }

    }

    // 確認キャンセルの時(重複時も同じ)
    const onConfirmCancelClick=(e)=>{
        e.preventDefault();

        // エラー後にやり直す際のことを考慮
        clearErrors();

        // 重複確認後の可能性も考慮して重複確認も戻す
        if(duplicatedCheck){
            setDuplicatedCheck(false)
        }
        // UIを投稿に戻す
        setIsConfirm(false);
      }

    // 重複確認でOKなとき
     const onDuplicatedOkClick=(e)=>{
        e.preventDefault();
        // sqlのimportテーブルから移行
        post(route("branch_manager.store_including_duplicated_plans"));
     }


    //エラー自体の削除
    useClearErrors({errors,clearErrors})

    //エラーのviewの削除(内部でuseEffect使用) //Errors自体は保護
    //useDisappearValidation({errors,setValidationHidden})

    return {onSelectedMainProjectChange,onShowAllTownsClick,onCloseAllTownsClick,handleAssignChangeInTowns,onSubmitBtnClick,onConfirmOkClick,onConfirmCancelClick,onDuplicatedOkClick};
}
