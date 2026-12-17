import { Field, inputCls } from "@/components/FormKit";
import { services } from "@/data/services";
import { selectedService } from "@/lib/service-request";

export function ServiceField({ slug }: { slug: string | undefined }) {
  const value = selectedService(slug);
  return <div className="sm:col-span-2"><Field name="service" label="Service souhaité">
    <select key={value} id="service" name="service" defaultValue={value} className={inputCls}>
      <option value="">Non précisé</option>
      {services.map((s) => <option key={s.slug} value={s.slug}>{s.shortTitle}</option>)}
    </select>
  </Field></div>;
}