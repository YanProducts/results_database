<?php

namespace App\Actions\BranchManager\Assgin\Management;

use App\Support\Common\ModelHelpers\BranchManagerListHelpers;
use App\Support\Common\ModelHelpers\DistributionRecordHelpers;
use App\Support\Common\ModelHelpers\FieldStaffListHelpers;

// 営業所担当から、スタッフごとの割り当ての編集
class EditAssign{
    // 誰を編集するか、もしくは全員を編集するか
    // 提出済のスタッフは除外
    public static function choice_staffs($date){
        // その営業所の全スタッフをidで返す(本来はここで稼働している条件までつける)
        $all_staff_lists_in_the_place=FieldStaffListHelpers::get_all_staffs_in_the_place(BranchManagerListHelpers::get_login_user_place_id());

        // 提出済みのスタッフ
        $reported_staffs_in_the_date=DistributionRecordHelpers::get_recorded_staffs_in_the_date_and_staffs($date,$all_staff_lists_in_the_place);


        // 提出済みのスタッフを除いたスタッフのidリストを返す
        return
        [
            "id_lists"=> $all_staff_lists_in_the_place->diff(),
            "all_staffs"=>$reported_staffs_in_the_date->isNotEmpty()
        ];
    }

    public static function get_routing_and_parameters(){

    }

}
