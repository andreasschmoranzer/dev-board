import { Switch } from "@/components/ui/switch";

type Props = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

function ToggleLightAndDarkMode({ checked, onCheckedChange }: Props) {
  return (
    <section className="w-full flex justify-center my-6">
      <Switch size="2xl" checked={checked} onCheckedChange={onCheckedChange} />
    </section>
  );
}

export default ToggleLightAndDarkMode;
