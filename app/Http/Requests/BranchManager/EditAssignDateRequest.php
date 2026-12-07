<?php

namespace App\Http\Requests\BranchManager;

use App\Rules\BranchManager\EditAssignDateRule;
use App\Rules\Common\NormalOrProjectOnlyAssignExistsRule;
use Illuminate\Foundation\Http\FormRequest;

class EditAssignDateRequest extends FormRequest
{

    // 営業所担当から、Assign編集のためのrequest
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
            // bailがあることで、前段階のエラーが即座に返り、最後の日付の検証が生じなくなる
            // 割り当てが存在しない場合もエラーに(planのみ存在の場合は編集ではなく投稿すれば良い)
            "date"=>["bail","required","date_format:Y-m-d",new EditAssignDateRule,new NormalOrProjectOnlyAssignExistsRule]
        ];
    }

    public function messages(){
        return [
            "date.requred"=>"日付が確認でkませんでした",
            "date.date_format"=>"日付の形式が不正です",
        ];
    }
}
