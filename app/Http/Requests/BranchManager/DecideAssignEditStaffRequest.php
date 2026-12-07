<?php

namespace App\Http\Requests\BranchManager;

use App\Rules\BranchManager\AllOrStaffIdRule;
use App\Rules\BranchManager\EditAssignDateRule;
use App\Rules\BranchManager\isRecordNotExistsRuleForAssignEdit;
use App\Rules\Common\NormalOrProjectOnlyAssignExistsRule;
use Illuminate\Foundation\Http\FormRequest;
use Override;

// 編集するスタッフ(とパターン)のバリデーション
// 日付は前段階で日付の様式自体は確認済だが、悪意を持ったパラメータ送信の可能性に加え、日を跨いだ場合に編集期限を過ぎている可能性を考慮する必要がある
class DecideAssignEditStaffRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            "date"=>["bail","required","date_format:Y-m-d",new EditAssignDateRule, new NormalOrProjectOnlyAssignExistsRule],
            "staff"=>["bail","required",new AllOrStaffIdRule,new isRecordNotExistsRuleForAssignEdit($this->input("date"))],//staff_idがallのどちらか(これが第一段階)。その日が提出済みかどうかで判断(これが第二段階)。第一段階から第二段階に進まないようにruleで作成
            "pattern"=>["required","in:town,map,projectOnly"]
        ];
    }
    #[Override]
    public function messages()
    {
        return [

        ];
    }
}
