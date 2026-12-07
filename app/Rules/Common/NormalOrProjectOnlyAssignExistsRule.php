<?php

namespace App\Rules\Common;

use App\Support\Common\ModelHelpers\BranchManagerListHelpers;
use App\Support\Common\ModelHelpers\DistributionAssignmentHelpers;
use App\Support\Common\ModelHelpers\DistributionProjectAssignmentHelpers;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

// その日に通常盤もしくは案件版のどちらかの割り当てが、そもそも存在するか(その営業所内で)
// クリックできないようにはなっているが、悪意のあるパラメータに対応
class NormalOrProjectOnlyAssignExistsRule implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  \Closure(string, ?string=): \Illuminate\Translation\PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        //その営業所の通常盤のassignが存在しない&その営業所の案件版のassignが存在しない=編集ではなく投稿するべき事象
        if(DistributionAssignmentHelpers::is_assign_exists_by_the_place_and_date($place_id=BranchManagerListHelpers::get_login_user_place_id(),$value) && DistributionProjectAssignmentHelpers::is_assign_exists_by_the_place_and_date($place_id,$value)){
            $fail("該当日の割り当てデータが存在しません\n編集ではなく投稿から行ってください");
        }


    }
}
