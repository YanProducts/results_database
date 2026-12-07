<?php

namespace App\Rules\BranchManager;

use App\Support\Common\ModelHelpers\DistributionRecordHelpers;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

// 編集を行うstaff_id(もしくはall)のrecordが存在していないかの再確認
// すでに確認済みだが悪意を持ったパラメータだけでなく、この間に報告書が送信された場合にも対応
class isRecordNotExistsRuleForAssignEdit implements ValidationRule
{
    // 日付をパラメータ送信
    public function __construct(public string $date)
    {}

    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        //その日のそのスタッフのデータが存在したらアウト
        if(DistributionRecordHelpers::data_in_the_date_and_staff($this->date,$value)->isNotEmpty()){
            $fail("報告書送信されたデータがあるため編集できません");
        }
    }
}
