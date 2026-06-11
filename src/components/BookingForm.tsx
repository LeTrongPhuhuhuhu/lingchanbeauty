"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Service = {
  id: string;
  name: string;
};

type BookingPayload = {
  name: string;
  phone: string;
  cccd: string;
  service: string;
  date: string;
  notes: string;
  facePhotoName: string;
};

export default function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [services, setServices] = useState<Service[]>([]);
  const [booking, setBooking] = useState<BookingPayload>({
    name: "",
    phone: "",
    cccd: "",
    service: defaultService,
    date: "",
    notes: "",
    facePhotoName: "",
  });
  const [status, setStatus] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedBookings, setSavedBookings] = useState<BookingPayload[]>([]);
  const labelClass = "flex flex-col gap-2 text-sm font-semibold text-[var(--brand-dark)]";
  const inputClass = "glass-input rounded-2xl p-4 text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)]/60";

  useEffect(() => {
    let isActive = true;

    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        if (!isActive) return;

        if (data.success && data.services.length > 0) {
          setServices(data.services);
          setBooking((b) => ({ ...b, service: defaultService || b.service || data.services[0].name }));
        } else if (defaultService) {
          setBooking((b) => ({ ...b, service: defaultService }));
        }
      })
      .catch((err) => console.error("Failed to load services", err));

    queueMicrotask(() => {
      if (!isActive) return;

      const stored = window.localStorage.getItem("lingchan_bookings");
      if (stored) {
        setSavedBookings(JSON.parse(stored));
      }
    });

    return () => {
      isActive = false;
    };
  }, [defaultService]);

  const updateField = (field: keyof BookingPayload, value: string) => {
    setBooking((current) => ({ ...current, [field]: value }));
  };

  const validate = () => {
    if (!booking.name || !booking.phone || !booking.cccd || !booking.date) {
      return "Vui lòng điền đầy đủ họ tên, số điện thoại, số CCCD và ngày giờ.";
    }
    if (booking.cccd.length < 9) {
      return "Số CCCD không hợp lệ. Vui lòng kiểm tra lại.";
    }
    if (!booking.facePhotoName) {
      return "Vui lòng chụp ảnh gương mặt để xác thực lịch hẹn.";
    }
    return "";
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    const validation = validate();
    if (validation) {
      setError(validation);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Lỗi khi gửi yêu cầu.");
      }

      const nextBookings = [booking, ...savedBookings].slice(0, 20);
      window.localStorage.setItem("lingchan_bookings", JSON.stringify(nextBookings));
      setSavedBookings(nextBookings);
      setStatus("Đặt lịch thành công. LingChan Beauty sẽ liên hệ xác nhận sớm nhất.");
      setBooking({
        name: "",
        phone: "",
        cccd: "",
        service: services[0]?.name || defaultService,
        date: "",
        notes: "",
        facePhotoName: "",
      });
    } catch {
      setError("Không thể gửi yêu cầu, vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      updateField("facePhotoName", file.name);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      id="booking"
      className="glass-panel relative overflow-hidden rounded-3xl p-6 md:p-12"
    >
      <div className="relative z-10 mb-10 flex flex-col gap-4 text-center md:text-left">
        <span className="section-kicker">Đặt lịch VIP</span>
        <h2 className="font-serif text-4xl text-[var(--brand-dark)]">Xác nhận lịch hẹn nhanh chóng</h2>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--muted)]">
          Chọn dịch vụ, khung giờ và để lại thông tin cần thiết. LingChan Beauty sẽ ưu tiên sắp xếp lịch hẹn phù hợp nhất cho bạn.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative z-10 grid gap-6 sm:grid-cols-2">
        <label className={labelClass}>
          Họ và tên
          <input value={booking.name} onChange={(event) => updateField("name", event.target.value)} className={inputClass} />
        </label>
        <label className={labelClass}>
          Số điện thoại
          <input
            value={booking.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="0909 123 456"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          Số CCCD
          <input value={booking.cccd} onChange={(event) => updateField("cccd", event.target.value)} className={inputClass} />
        </label>
        <label className={labelClass}>
          Dịch vụ
          <select
            value={booking.service}
            onChange={(event) => updateField("service", event.target.value)}
            className={`${inputClass} appearance-none`}
          >
            {services.length === 0 && <option value="" className="text-[var(--brand-dark)]">Đang tải...</option>}
            {services.map((service) => (
              <option key={service.id} value={service.name} className="text-[var(--brand-dark)]">
                {service.name}
              </option>
            ))}
            {services.length === 0 ? (
              <>
                <option value="Khử thâm môi" className="text-[var(--brand-dark)]">Khử thâm môi</option>
                <option value="Filler môi & má" className="text-[var(--brand-dark)]">Filler môi & má</option>
              </>
            ) : null}
          </select>
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Ngày & giờ mong muốn
          <input
            type="datetime-local"
            value={booking.date}
            onChange={(event) => updateField("date", event.target.value)}
            className={inputClass}
          />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Ghi chú thêm
          <textarea value={booking.notes} onChange={(event) => updateField("notes", event.target.value)} className={`${inputClass} min-h-28`} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          Chụp ảnh gương mặt để xác thực
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className={`${inputClass} file:mr-4 file:rounded-full file:border-0 file:bg-[var(--brand-dark)] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-[var(--brand-sky)]`}
          />
          {booking.facePhotoName ? <span className="mt-1 text-xs text-[var(--brand-sky)]">Đã chọn: {booking.facePhotoName}</span> : null}
        </label>

        <div className="mt-4 sm:col-span-2">
          {error ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 rounded-2xl border border-[var(--brand-red)]/20 bg-[var(--brand-red)]/10 p-4 text-sm text-[var(--brand-red)]">
              {error}
            </motion.div>
          ) : null}
          {status ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 rounded-2xl border border-[var(--brand-sky)]/20 bg-[var(--brand-sky)]/10 p-4 text-sm text-[var(--brand-dark)]">
              {status}
            </motion.div>
          ) : null}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="glass-button-dark inline-flex w-full items-center justify-center rounded-full px-8 py-4 text-base font-semibold transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Đang xử lý..." : "Xác nhận đặt lịch"}
          </motion.button>
        </div>
      </form>
    </motion.section>
  );
}
