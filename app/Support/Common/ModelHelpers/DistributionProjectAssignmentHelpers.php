<?php

// DistributionAssignmtntのヘルパー
namespace App\Support\Common\ModelHelpers;

use App\Exceptions\BusinessException;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Models\DistributionProjectAssignment;

class DistributionProjectAssignmentHelpers{
    // 該当スタッフ、該当日における割当済みの案件


    // 該当スタッフ、該当期間における、未提出以外のデータ(status=1かどうかで行うと2日案件で2日に分けて行く予定の場合が含まれなくなるので、該当日該当スタッフのデータがあるかどうかで検証)

    // その日、そのスタッフの案件版のデータが存在するか
    public static function data_is_exists_by_the_date_and_staff($staff,$date){
        return DistributionProjectAssignment::where("staff_id",$staff)->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
               $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->exists();
    }

    // その日、その営業所のスタッフの案件版のデータが存在するか
    public static function is_assign_exists_by_the_place_and_date($place_id,$date){
        return DistributionProjectAssignment::where("staff_id",FieldStaffListHelpers::get_all_staffs_in_the_place($place_id))->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
               $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->exists();
    }





    // 該当営業所(authから取得)における、期間内における割り当てデータが少しでもある日時を配列で返す
    public static function get_date_sets_having_assign_data($start_offset,$end_offset,$place_id){

        // nowならデータを入れた時刻より前のものは弾いてしまう
        // 00:00:00でtodayは挿入
        $date=CarbonImmutable::today();

         return
        //  00:00:00ではじめているので、endOfDay()を入れておかないと
         DistributionProjectAssignment::whereBetween("date",[$date->addDays($start_offset),$date->addDays($end_offset)->endOfDay()])->whereIn("staff_id", FieldStaffListHelpers::get_all_staffs_in_the_place($place_id))->pluck("date")->unique();

    }

    // 指定された期間内におけるAssignされたproject_plannedのid(最終的にはprojectのidとround_numberも取得に繋げる)とスタッフIdで取得[日付でgroupBy]（*ここは通常盤のassignとも最終的に連結する）
    // staffIdは既に取得済み
    public static function get_assigns_between_the_date($staff_ids,$start_date,$end_date){
        return DistributionProjectAssignment::select("project_plan_id","staff_id","date")->whereBetween("date",[$start_date,$end_date])->whereIn("staff_id",$staff_ids)->get()->groupBy("date");
    }

    // 特定のスタッフ、特定の期間のコレクションの取得
    public static function get_assigns_by_staff_and_date($staff_id,$date_sets){
        return DistributionProjectAssignment::whereIn("date",$date_sets)->where("staff_id",$staff_id)->get();
    }


    // 指定された日、指定された営業所における、Assignの削除()
    public static function delete_assign_in_the_date_and_plan_ids($date,$place_id){

        // 既にトランザクションの内部にいる前提
        // end_dateを指定していない前提(そもそもend_dateが必要かも難しい)
        DistributionProjectAssignment::where("date",$date)->whereIn("staff_id",FieldStaffListHelpers::get_all_staffs_in_the_place($place_id))->delete();
    }

    // 案件で振った際に、該当スタッフはprojet_plan_idを振られた予定を持っているか
    public static function is_project_plan_id_by_the_staff_and_date_exists($staff_id,$date,$project_plan_id){
        return DistributionProjectAssignment::where("staff_id",$staff_id)->where("project_plan_id",$project_plan_id)->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
                $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })
        ->exists();
    }

    // そのスタッフ、その日付、そのproject_plan_ids(複数)がセットになったdistribution_project_assignmentsのidセットを返す
    public static function get_ids_by_project_plan_ids_and_staff_and_date($staff_id,$date,$project_plan_ids){
        return DistributionProjectAssignment::where("staff_id",$staff_id)->whereIn("project_plan_id",$project_plan_ids)->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
                $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->pluck("id");
    }


    // そのスタッフセット、その日における、plan_id(project_plan_idではなく)を返す
    public static function get_staff_and_plan_ids_in_the_date($date,$staff_ids){

        // 案件のみ版のproject_plan_idをスタッフ別に格納したもの
        $project_only_project_plan_id_in_the_date=DistributionProjectAssignment::whereIn("staff_id",$staff_ids)->where(function($query)use($date){
            $query->where("date",$date)
            ->orWhere(function($inner_query)use($date){
                $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->get(["staff_id","project_plan_id"])->groupBy("staff_id")->map(fn($data_by_each_staff) => $data_by_each_staff->pluck("project_plan_id"));

        // 取得されたproject_plan_idから逆引きしたplan_idのセット
        $plan_ids_by_project_plan_ids=ProjectPlannedCountHelpers::get_plan_ids_by_project_planned_ids($project_only_project_plan_id_in_the_date->flatten(1));

        // 最終的に[staff_id=>plan_idの配列]で返す(staff_idはすでにキーになっている)
        return $project_only_project_plan_id_in_the_date->map(fn($each_project_plan)=>$plan_ids_by_project_plan_ids->only($each_project_plan)->flatten(1)
        );
    }

    // 複数の該当スタッフにおけるassignはされたがsubmitされていないデータ(提出された日はすでに取得済み) date_setsを指定すると「指定された期間」のものになる。
    // これは仕様変更かも！

    public static function get_not_submitted_data_from_plural_staff_ids($staff_ids,$submitted_data_in_the_staffs_and_dates,$date_sets=null){

    // staff_idとdateのセットが提出済みのものを削除
    return DistributionProjectAssignment::whereIn("staff_id", $staff_ids)
    ->where(function($query)use($date_sets){
        if(!empty($date_sets)){
            $query->whereIn("date",array_keys($date_sets));
        }
    })
    ->whereNot(function($query)use($submitted_data_in_the_staffs_and_dates){

    // staff_idとdateでgroupbyする？



        // staff_idとdateのセットはsubmitted_data_in_the_staffs_and_datesから捕捉
        foreach($submitted_data_in_the_staffs_and_dates as $submitted_data){

            // 上記のデータをforeachで回し、削除するデータを積み重ねていく(orWhereで積み重ねる)
            $query->orWhere(function($inner_query)use($submitted_data){
            $inner_query->where("staff_id",$submitted_data->staff_id)->where("date",$submitted_data->distribution_date);
            });
        }
    });
    }



}
