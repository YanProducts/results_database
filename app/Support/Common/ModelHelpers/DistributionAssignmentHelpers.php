<?php

// DistributionAssignmtntのヘルパー
namespace App\Support\Common\ModelHelpers;

use App\Exceptions\BusinessException;
use App\Models\DistributionAssignment;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class DistributionAssignmentHelpers{
    // 該当スタッフ、該当日における割当済みの案件
    // 該当スタッフ、該当期間における、未提出以外のデータ(status=1かどうかで行うと2日案件で2日に分けて行く予定の場合が含まれなくなるので、該当日該当スタッフのデータがあるかどうかで検証)

    // その日、そのスタッフのデータが存在するか
    public static function data_is_exists_by_the_date_and_staff($staff,$date){
        return DistributionAssignment::where("staff_id",$staff)->where(function($query)use($date){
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
          DistributionAssignment::whereBetween("date",[$date->addDays($start_offset),$date->addDays($end_offset)->endOfDay()])->whereIn("staff_id", FieldStaffListHelpers::get_all_staffs_in_the_place($place_id))->pluck("date")->unique();
    }

    // 該当営業所、該当日(1日)のassignは存在するか
    public static function is_assign_exists_by_the_place_and_date($place_id,$date){
        return DistributionAssignment::whereIn("staff_id",FieldStaffListHelpers::get_all_staffs_in_the_place($place_id))->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
               $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->exists();
    }


    // 該当id、該当スタッフ、該当の日付のassignは存在するか？
    public static function is_assign_id_by_the_staff_and_date_exists($id,$staff_id,$date){
        return DistributionAssignment::where("staff_id",$staff_id)->where("id",$id)->where(function($query)use($date){
            $query->where("date",$date)->orWhere(function($inner_query)use($date){
               $inner_query->where("date","<=",$date)->where("end_date",">=",$date);
            });
        })->exists();
    }

    // 該当のplanに対応するassignの取得
    public static function get_assigns_by_plan_ids($plan_ids){
        return DistributionAssignment::select("plan_id","staff_id","date")->whereIn("plan_id",$plan_ids)->get()->groupBy("plan_id");
    }


    // その日の複数スタッフに割り当てられている案件を[スタッフid=>planidセット]で変換
    public static function get_staff_and_plan_ids_in_the_date($date,$staff_ids){

        return (DistributionAssignment::select("staff_id","plan_id")->whereIn("staff_id",$staff_ids)
        ->where(function($outer_query)use($date){
        $outer_query->where(function($query)use($date){$query->where("date","<=",$date)->where("end_date",">=",$date);})
        ->orWhere(function($query)use($date){$query->where("date",$date)->whereNull("end_date");});
        })
        ->get()->groupBy("staff_id"))->mapWithKeys(fn($each_data,$staff_id)=>[$staff_id=>$each_data->pluck("plan_id")]);
    }

    // 複数の該当スタッフにおけるassignはされたがsubmitされていないデータ(提出された日はすでに取得済み) date_setsを指定すると「指定された期間」のものになる。
    public static function get_not_submitted_data_from_plural_staff_ids($staff_ids,$submitted_data_in_the_staffs_and_dates,$date_sets=null){

        // staff_idとdateのセットが提出済みのものを削除
        return DistributionAssignment::whereIn("staff_id", $staff_ids)
        ->where(function($query)use($date_sets){
            if(!empty($date_sets)){
                $query->whereIn("date",array_keys($date_sets));
            }
        })
        ->whereNot(function($query)use($submitted_data_in_the_staffs_and_dates){
            // staff_idとdateのセットはsubmitted_data_in_the_staffs_and_datesから捕捉
            foreach($submitted_data_in_the_staffs_and_dates as $submitted_data){
                // 上記のデータをforeachで回し、削除するデータを積み重ねていく(orWhereで積み重ねる)
                $query->orWhere(function($inner_query)use($submitted_data){
                $inner_query->where("staff_id",$submitted_data->staff_id)->where("date",$submitted_data->distribution_date);
                });
            }
        });
        }

        // 指定された日、指定されたplan_idリストにおける、Assignの削除()
        //複数日のものをどう反映させるか？現状はend_dateは使用していない。最後まで現状の形式のままでいくのも1つ
        public static function delete_assign_in_the_date_and_plan_ids($date,$plan_ids){
            // 既にトランザクションの内部にいる前提
            DistributionAssignment::where("date",$date)->whereIn("plan_id",$plan_ids)->delete();
        }

}
