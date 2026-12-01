<?php

namespace App\Actions\BranchManager\Report;

use App\Actions\Shared\StoreReports\PrepareForFromProjectOnlyStoreDistributionRecord;
use App\Actions\Shared\StoreReports\PrepareForStoreDistributionRecord;
use App\Models\DistributionAssignment;
use App\Models\DistributionRecord;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

// 報告書を編集したものを保存する
class StoreEditedReports{
    // 編集して保存する一連の流れ
    public static function store_edited_reports($date,$report_data,$staff_id,$project_only_flag){
        DB::transaction(function()use($date,$report_data,$staff_id,$project_only_flag){

         if($project_only_flag){

 Log::info("編集時のreport_data", $report_data);


         // 案件のみの時
            [$assign_project_ids,$insert_array]=PrepareForFromProjectOnlyStoreDistributionRecord::prepare_for_store($date,$report_data,$staff_id,false);

Log::info("upsert直前のinsert_array", $insert_array);


            // そのスタッフ、その日付、そのプランId(assign_idから取得)に対応するデータ(必ず1つ以内)があれば更新、なければ登録
            DistributionRecord::upsert($insert_array,uniqueBy:["distribution_date","staff_id","plan_id"],update:["distribution_count"]);

            // projectOnlyのassignmentのstatusの変更
            // DistributionAssignment::whereIn("id",$assign_ids)->where("status","<>",1)->update(["status"=>1]);

        }else{

            [$assign_ids,$insert_array]=PrepareForStoreDistributionRecord::prepare_for_store($date,$report_data,$staff_id,true);

                // そのスタッフ、その日付、そのプランId(assign_idから取得)に対応するデータ(必ず1つ以内)があれば更新、なければ登録
                DistributionRecord::upsert($insert_array,uniqueBy:["distribution_date","address_id","plan_id"],update:["distribution_count"]);

               // assignmentのstatusの変更
                DistributionAssignment::whereIn("id",$assign_ids)->where("status","<>",1)->update(["status"=>1]);
                }

            });
    }
}
