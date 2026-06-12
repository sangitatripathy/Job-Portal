import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";

function CommonForm({
  action,
  formControls,
  formData,
  setFormData,
  buttonText,
  handleFileChange,
  isBtnDisabled,
  btnType,
}) {
  const renderInputByComponentType = (control) => {

    let content = null;

    switch (control.componentType) {
      case "input":
        content = (
          <Input
            type="text"
            id={control.name}
            disabled={control.disabled}
            placeholder={control.placeholder}
            name={control.name}
            value={formData[control.name]}
            onChange={(e) =>
              setFormData({
                ...formData,
                [e.target.name]: e.target.value,
              })
            }
            className="w-full rounded-md h-15 px-4 border dark:bg-black bg-gray-100 text-lg outline-none drop-shadow-sm transition-all duration-200 ease-in-out focus:bg-white focus:drop-shadow-lg focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        );
        break;

      case "file":
        content = (
          <Label
            htmlFor={control.name}
            className="flex bg-gray-100 dark:bg-black items-center px-3 py-3 mx-auto mt-6 text-center border-2 border-dashed rounded-lg cursor-pointer"
          >
            <h2>{control.label}</h2>
            <Input id={control.name} type="file" onChange={handleFileChange} />
          </Label>
        );
        break;
      default:
        content = null;
    }
    return content;
  };


  return (
    <form action={action}>
      {formControls.map((control) => (
        <div key={control.name} className="mt-6">
          {renderInputByComponentType(control)}
        </div>
      ))}
      <div className="mt-6 w-full">
        <Button
          disabled={isBtnDisabled}
          type={btnType || "submit"}
          className="disabled:opacity-60 flex h-11 items-center justify-center px-5 "
        >
          {buttonText}
        </Button>
      </div>
    </form>
  );
}

export default CommonForm;
