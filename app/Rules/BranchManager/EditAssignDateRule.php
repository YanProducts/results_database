<?php

namespace App\Rules\BranchManager;

use App\Constants\Date;
use Carbon\CarbonImmutable;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

class EditAssignDateRule implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    // 営業所担当が割り当ての編集の際のルール
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        //本日の日付(00:00:00)
        $today=CarbonImmutable::today();
        // 投稿された日付をcarbonに直す
        $target_date = CarbonImmutable::parse($value);

        // スタッフの割り当てが割り当て可能最初の日付から割り当て最後の日付の範囲内か
        if($target_date<$today->addDays(Date::StartOffsetInStaffAssignMent) || $target_date>$today->addDays(Date::EndOffsetInStaffAssignMent)->endOfDay()){
            $fail("日付が割り当て可能な範囲対象外です");
        }

    }
}
