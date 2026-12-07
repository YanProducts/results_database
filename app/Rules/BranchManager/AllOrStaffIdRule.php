<?php

namespace App\Rules\BranchManager;

use App\Models\FieldStaffList;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

// assignで編集するスタッフのバリデーションルール。スタッフIdかallのどちらか（そのスタッフが提出済みではないかは、別のruleで検証）。
class AllOrStaffIdRule implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if($value!=="all" && FieldStaffList::where("id",$value)->exists()){
            $fail("対象のスタッフが存在しません");
        }
    }
}
