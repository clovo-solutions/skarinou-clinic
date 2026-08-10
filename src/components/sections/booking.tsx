"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Check, Send, PawPrint, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CircularBadge } from "@/components/ui/circular-badge";
import { Blob } from "@/components/motion/decor";
import { SERVICES } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  petType: string;
  service: string;
  message: string;
};

export function Booking() {
  const t = useTranslations("booking");
  const tServices = useTranslations("services");
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>();

  async function onSubmit() {
    // No backend in this demo — simulate a network round-trip.
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  }

  const fieldClass =
    "w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-ink shadow-sm ring-1 ring-ink/10 outline-none transition-shadow placeholder:text-muted/60 focus:ring-2 focus:ring-brand-blue";
  const labelClass = "mb-1.5 block text-sm font-semibold text-ink";
  const errorClass = "mt-1 text-xs font-medium text-red-500";

  return (
    <section id="contact" className="scroll-mt-28 px-4 py-16 sm:py-24">
      <div className="container-edge relative px-0">
        {/* Rotating "Book a visit" badge, floating on the top-left corner. */}
        <CircularBadge className="pointer-events-none absolute -left-6 -top-12 z-20 w-24 sm:-left-12 sm:-top-16 sm:w-32 lg:-left-16 lg:-top-20 lg:w-40" />

        <div className="relative overflow-hidden rounded-5xl bg-brand-blue px-6 py-14 shadow-float sm:px-12 sm:py-16 lg:px-16">
          <Blob className="-right-20 -top-20 opacity-40" color="rgba(199,243,74,0.6)" />
          <Blob className="-bottom-24 -left-20 opacity-30" color="rgba(255,255,255,0.5)" />

          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            {/* Left — pitch + direct contact */}
            <div className="flex flex-col justify-center">
              <SectionHeading
                eyebrow={t("eyebrow")}
                title={t("title")}
                lead={t("lead")}
                tone="white"
              />

              <div className="mt-10 flex flex-col gap-3">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group flex items-center gap-4 rounded-3xl bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-blue">
                    <Phone className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-white/70">
                      {t("phoneLabelShort")}
                    </span>
                    <span className="block text-lg font-bold text-white">
                      {site.phoneDisplay}
                    </span>
                  </span>
                </a>
                <a
                  href={`https://wa.me/${site.whatsappHref.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-3xl bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-lime text-ink">
                    <MessageCircle className="h-5 w-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-white/70">
                      {t("whatsappLabel")}
                    </span>
                    <span className="block text-lg font-bold text-white">
                      {site.whatsappHref}
                    </span>
                  </span>
                </a>
              </div>

              {/* Embedded Google map of the real clinic location */}
              <div className="group relative mt-6 overflow-hidden rounded-3xl ring-1 ring-white/20">
                <iframe
                  title={t("mapTitle")}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(
                    site.maps.query,
                  )}&hl=en&z=15&output=embed`}
                  className="block h-56 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    site.maps.query,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-ink shadow-lift backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <MapPin className="h-3.5 w-3.5 text-brand-blue" aria-hidden />
                  {t("directions")}
                </a>
              </div>
            </div>

            {/* Right — appointment form */}
            <div className="rounded-4xl bg-white p-6 shadow-lift sm:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-lime text-ink">
                    <Check className="h-8 w-8" aria-hidden />
                  </span>
                  <p className="mt-6 max-w-xs text-lg font-semibold text-ink">
                    {t("form.success")}
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="grid gap-4 sm:grid-cols-2"
                >
                  <div className="sm:col-span-2">
                    <label htmlFor="bk-name" className={labelClass}>
                      {t("form.name")}
                    </label>
                    <input
                      id="bk-name"
                      className={fieldClass}
                      placeholder={t("form.namePlaceholder")}
                      aria-invalid={!!errors.name}
                      {...register("name", { required: true })}
                    />
                    {errors.name && (
                      <p className={errorClass}>{t("form.required")}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-email" className={labelClass}>
                      {t("form.email")}
                    </label>
                    <input
                      id="bk-email"
                      type="email"
                      className={fieldClass}
                      placeholder={t("form.emailPlaceholder")}
                      aria-invalid={!!errors.email}
                      {...register("email", {
                        required: true,
                        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      })}
                    />
                    {errors.email && (
                      <p className={errorClass}>
                        {errors.email.type === "pattern"
                          ? t("form.invalidEmail")
                          : t("form.required")}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bk-phone" className={labelClass}>
                      {t("form.phone")}
                    </label>
                    <input
                      id="bk-phone"
                      type="tel"
                      className={fieldClass}
                      placeholder={t("form.phonePlaceholder")}
                      {...register("phone")}
                    />
                  </div>

                  <div>
                    <label htmlFor="bk-pet" className={labelClass}>
                      {t("form.petType")}
                    </label>
                    <select id="bk-pet" className={cn(fieldClass, "appearance-none")} {...register("petType")}>
                      <option value="dog">{t("form.petTypeOptions.dog")}</option>
                      <option value="cat">{t("form.petTypeOptions.cat")}</option>
                      <option value="other">{t("form.petTypeOptions.other")}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="bk-service" className={labelClass}>
                      {t("form.service")}
                    </label>
                    <select id="bk-service" className={cn(fieldClass, "appearance-none")} {...register("service")}>
                      {SERVICES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {tServices(`items.${s.key}.title`)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="bk-message" className={labelClass}>
                      {t("form.message")}
                    </label>
                    <textarea
                      id="bk-message"
                      rows={3}
                      className={cn(fieldClass, "resize-none")}
                      placeholder={t("form.messagePlaceholder")}
                      {...register("message")}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? (
                        t("form.submitting")
                      ) : (
                        <>
                          {t("form.submit")}
                          <Send className="h-4 w-4" aria-hidden />
                        </>
                      )}
                    </Button>
                    <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                      <PawPrint className="h-3.5 w-3.5" aria-hidden />
                      {site.address.street}, {site.address.locality},{" "}
                      {site.address.country}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
