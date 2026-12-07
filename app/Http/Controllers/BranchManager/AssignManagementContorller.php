<?php

namespace App\Http\Controllers\BranchManager;

use App\Actions\BranchManager\Assgin\Management\AssignOverview;
use App\Actions\BranchManager\Assgin\Management\EditAssign;
use App\Actions\BranchManager\Assgin\Management\ResetAssign;
use App\Exceptions\BusinessException;
use App\Http\Controllers\Controller;
use App\Http\Requests\BranchManager\DecideAssignEditStaffRequest;
use App\Http\Requests\BranchManager\EditAssignDateRequest;
use App\Http\Requests\BranchManager\ResetAssignRequest;
use App\Support\Common\ModelHelpers\FieldStaffListHelpers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class AssignManagementContorller extends Controller
{

    // スタッフに割り当てた案件の一覧
    public function assign_overview(){
        return Inertia::render("BranchManager/Overview/StaffAssignOverview",[
            "what"=>"営業所担当",
            "type"=>"案件一覧",
            // 「日付=>この営業所に振られたproject(plan)=>そのprojectを配布する人」という配列で取得
            "allData"=>AssignOverview::get_overview_data()
        ]);
    }

    // スタッフへの割り当ての編集。当日まで変更可能に。
    // ただし配布データが存在すれば変更不可にする(その場合は報告書の編集より提出。備考欄に記入)
    // 編集可能なスタッフ候補返す
    public function edit_assign(EditAssignDateRequest $request){

        // そに日に稼働しているスタッフかつ、reportを提出していないスタッフリスト
        // id_listsに番号の配列と、all_staffsがtrue/falseで返る
        $staffs=EditAssign::choice_staffs($date=$request->date);

        // リロードを表示させるためにredirectを挟む
        return redirect()->route("branch_manager.view_edit_staff_lists")->with([
            "edit_available_staff_lists"=>$staffs,
            "date"=>$date
        ]);
    }

    // スタッフの取得
    public function view_edit_staff_lists(){
        //sessionが存在していなければエラー(sessionはパラメータとは違うので、ユーザーからは送信できない。直接アドレスを入力されたことに備えて、セッションの確認のみすれば良い。ワンタイムセッションすぐ破棄されるので消す必要はない)
        $staff_lists=session("edit_available_staff_lists");
        $date=session("deta");

        // sessionがあれば問題ないがstaff_listsは後のエラー防止のため念の為確認
        if(empty($date) || !is_array($staff_lists) || !array_key_exists("id_lists",$staff_lists) ||!array_key_exists("all_staffs",$staff_lists) ){
            throw new BusinessException("不正なルートです");
        }

        return Inertia::render("BranchManager/EditAssign/ChoiceEditStaffs",[
            "type"=>"編集スタッフの選択",
            "date"=>$date,
            "staffs"=>FieldStaffListHelpers::get_staff_names_from_id_array($staff_lists["id_lists"]),//その営業所(今後余裕あればその日稼働)でかつ報告書提出していないスタッフ
            "all"=>$staff_lists["all_staffs"] //全員割り当てが可能かどうか(１人でも報告書提出したいたらアウト)
        ]);
    }

    // いつ、誰のassignを変更するかの決定(特定スタッフもしくは全員/townかmapかproject_onlyか)
    public function decide_assign_edit_staff(DecideAssignEditStaffRequest $request){
        $date=$request->date;
        $staff=$request->staff;
        $pattern=$request->pattern;

        if($staff=="all"){
            
        }else{

        }

        // 引数に応じてリダイレクト先を分ける
        return redirect()->route("");

    }

    // 割り当てリセット。当日までリセット可能に。
    // ただし配布データが存在すれば変更不可にする(その場合は報告書の編集より提出。備考欄に記入)
    public function reset_assign(ResetAssignRequest $request){

        try{
            // 削除の流れ
            ResetAssign::reset_process($request->date);
        }catch(\Throwable $e){
            // エラー処理はbootstrap/app.phpに任す
            throw new BusinessException($e instanceof BusinessException ? $e->getMessage() : "予期せぬエラーです");
        }

        return redirect()->route("view_information")->with(["information_message"=>"登録完了しました","linkRouteName"=>"branch_manager.assign_overview","linkPageInJpn"=>"現在の割り当ての確認"]);
    }
}
