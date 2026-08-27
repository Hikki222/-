"use client";

import { useState } from "react";
import { CheckCircle, AlertCircle, Loader2, ChevronDown } from "lucide-react";

const RACES = [
  "Человек",
  "Эльф",
  "Тёмный эльф",
  "Гном",
  "Дварф",
  "Полурослик",
  "Орк",
  "Полуорк",
  "Тифлинг",
  "Драконорождённый",
  "Гоблин",
  "Троль",
  "Ангел",
  "Демон",
  "Другое",
];

const SKILLS_OPTIONS = [
  "Фехтование",
  "Стрельба из лука",
  "Магия огня",
  "Магия льда",
  "Магия молнии",
  "Темная магия",
  "Целительство",
  "Некромантия",
  "Иллюзии",
  "Скрытность",
  "Взлом замков",
  "Выживание",
  "Дипломатия",
  "Торговля",
  "Алхимия",
  "Кузнечество",
  "Верховая езда",
  "Дрессировка зверей",
];

interface FormData {
  firstName: string;
  lastName: string;
  race: string;
  age: string;
  height: string;
  origin: string;
  biography: string;
  skills: string[];
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  race?: string;
  age?: string;
  height?: string;
  origin?: string;
  biography?: string;
  skills?: string;
}

export default function ApplicationForm() {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    race: "",
    age: "",
    height: "",
    origin: "",
    biography: "",
    skills: [],
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<number | null>(null);
  const [customSkillInput, setCustomSkillInput] = useState("");

  // Порядок полей сверху вниз — нужен, чтобы прокрутить к САМОЙ ПЕРВОЙ ошибке
  const FIELD_ORDER: (keyof FormErrors)[] = [
    "firstName",
    "lastName",
    "race",
    "age",
    "height",
    "origin",
    "biography",
    "skills",
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = "Введите имя";
    if (!formData.lastName.trim()) newErrors.lastName = "Введите фамилию";
    if (!formData.race) newErrors.race = "Выберите расу";
    if (!formData.age) {
      newErrors.age = "Введите возраст";
    } else {
      const age = parseInt(formData.age, 10);
      if (isNaN(age) || age < 1 || age > 9999) newErrors.age = "Возраст от 1 до 9999 лет";
    }
    if (!formData.height) {
      newErrors.height = "Введите рост";
    } else {
      const h = parseInt(formData.height, 10);
      if (isNaN(h) || h < 50 || h > 500) newErrors.height = "Рост от 50 до 500 см";
    }
    if (!formData.origin.trim()) newErrors.origin = "Укажите происхождение";
    if (!formData.biography.trim() || formData.biography.trim().length < 20)
      newErrors.biography = "Биография должна быть не менее 20 символов";
    if (formData.skills.length === 0) newErrors.skills = "Выберите хотя бы один навык";
    setErrors(newErrors);

    // На мобильных экранах кнопка отправки находится далеко внизу длинной формы.
    // Без прокрутки к ошибке пользователь просто не видит, почему "ничего не произошло".
    const firstErrorField = FIELD_ORDER.find((key) => newErrors[key]);
    if (firstErrorField) {
      requestAnimationFrame(() => {
        const el = document.getElementById(`field-${firstErrorField}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
    if (errors.skills) setErrors((prev) => ({ ...prev, skills: undefined }));
  };

  const addCustomSkill = () => {
    const value = customSkillInput.trim();
    if (!value) return;
    setFormData((prev) => {
      const exists = prev.skills.some(
        (s) => s.toLowerCase() === value.toLowerCase()
      );
      return exists ? prev : { ...prev, skills: [...prev.skills, value] };
    });
    setCustomSkillInput("");
    if (errors.skills) setErrors((prev) => ({ ...prev, skills: undefined }));
  };

  const handleCustomSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addCustomSkill();
    }
  };

  const removeSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          race: formData.race,
          age: parseInt(formData.age, 10),
          height: parseInt(formData.height, 10),
          origin: formData.origin.trim(),
          biography: formData.biography.trim(),
          skills: formData.skills.join(", "),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ошибка сервера");
      }

      setSubmittedId(data.application?.id ?? null);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Неизвестная ошибка");
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      race: "",
      age: "",
      height: "",
      origin: "",
      biography: "",
      skills: [],
    });
    setErrors({});
    setStatus("idle");
    setErrorMessage("");
    setSubmittedId(null);
    setCustomSkillInput("");
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-900/40 border-2 border-emerald-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
          <CheckCircle className="w-10 h-10 text-emerald-400" />
        </div>
        <h3 className="text-3xl font-bold text-amber-300 mb-3 tracking-wide">
          Заявка принята!
        </h3>
        <p className="text-amber-100/70 text-lg mb-2">
          Ваш свиток доставлен в Гильдию Героев
        </p>
        {submittedId && (
          <p className="text-amber-500/60 text-sm mb-8">
            Номер заявки: <span className="text-amber-400 font-bold">#{submittedId}</span>
          </p>
        )}
        <div className="h-px w-48 bg-amber-700/40 mb-8" />
        <p className="text-stone-400 text-sm max-w-sm mb-8">
          Совет Гильдии рассмотрит вашу кандидатуру и свяжется с вами через гонца или магический кристалл.
        </p>
        <button
          onClick={handleReset}
          className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold rounded-lg tracking-widest uppercase text-sm transition-all duration-200 shadow-lg hover:shadow-amber-500/30 cursor-pointer"
        >
          Подать ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Name row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Имя" required error={errors.firstName} fieldId="firstName">
          <input
            type="text"
            value={formData.firstName}
            onChange={(e) => {
              setFormData((p) => ({ ...p, firstName: e.target.value }));
              if (errors.firstName) setErrors((p) => ({ ...p, firstName: undefined }));
            }}
            placeholder="Арагорн"
            className={inputClass(!!errors.firstName)}
          />
        </FormField>

        <FormField label="Фамилия" required error={errors.lastName} fieldId="lastName">
          <input
            type="text"
            value={formData.lastName}
            onChange={(e) => {
              setFormData((p) => ({ ...p, lastName: e.target.value }));
              if (errors.lastName) setErrors((p) => ({ ...p, lastName: undefined }));
            }}
            placeholder="Элессар"
            className={inputClass(!!errors.lastName)}
          />
        </FormField>
      </div>

      {/* Race */}
      <FormField label="Раса" required error={errors.race} fieldId="race">
        <div className="relative">
          <select
            value={formData.race}
            onChange={(e) => {
              setFormData((p) => ({ ...p, race: e.target.value }));
              if (errors.race) setErrors((p) => ({ ...p, race: undefined }));
            }}
            className={`${inputClass(!!errors.race)} appearance-none pr-10`}
          >
            <option value="" disabled>— Выберите расу —</option>
            {RACES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500 pointer-events-none" />
        </div>
      </FormField>

      {/* Age & Height */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Возраст (лет)" required error={errors.age} fieldId="age">
          <input
            type="number"
            min={1}
            max={9999}
            value={formData.age}
            onChange={(e) => {
              setFormData((p) => ({ ...p, age: e.target.value }));
              if (errors.age) setErrors((p) => ({ ...p, age: undefined }));
            }}
            placeholder="25"
            className={inputClass(!!errors.age)}
          />
        </FormField>

        <FormField label="Рост (см)" required error={errors.height} fieldId="height">
          <input
            type="number"
            min={50}
            max={500}
            value={formData.height}
            onChange={(e) => {
              setFormData((p) => ({ ...p, height: e.target.value }));
              if (errors.height) setErrors((p) => ({ ...p, height: undefined }));
            }}
            placeholder="180"
            className={inputClass(!!errors.height)}
          />
        </FormField>
      </div>

      {/* Origin */}
      <FormField label="Происхождение" required error={errors.origin} fieldId="origin">
        <input
          type="text"
          value={formData.origin}
          onChange={(e) => {
            setFormData((p) => ({ ...p, origin: e.target.value }));
            if (errors.origin) setErrors((p) => ({ ...p, origin: undefined }));
          }}
          placeholder="Королевство Гондор, север Средиземья"
          className={inputClass(!!errors.origin)}
        />
      </FormField>

      {/* Biography */}
      <FormField label="Биография" required error={errors.biography} fieldId="biography">
        <textarea
          rows={5}
          value={formData.biography}
          onChange={(e) => {
            setFormData((p) => ({ ...p, biography: e.target.value }));
            if (errors.biography) setErrors((p) => ({ ...p, biography: undefined }));
          }}
          placeholder="Опишите свой жизненный путь, великие свершения и тёмные тайны..."
          className={`${inputClass(!!errors.biography)} resize-none`}
        />
        <p className="text-xs text-stone-500 mt-1">
          {formData.biography.length} / минимум 20 символов
        </p>
      </FormField>

      {/* Skills */}
      <FormField label="Навыки" required error={errors.skills} fieldId="skills">
        <div className="flex flex-wrap gap-2 mt-1">
          {SKILLS_OPTIONS.map((skill) => {
            const selected = formData.skills.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => handleSkillToggle(skill)}
                className={`px-3 py-1.5 text-sm rounded-full border transition-all duration-150 cursor-pointer font-medium tracking-wide
                  ${selected
                    ? "bg-amber-600 border-amber-500 text-stone-950 shadow-[0_0_10px_rgba(217,119,6,0.4)]"
                    : "bg-stone-900/50 border-stone-700 text-stone-300 hover:border-amber-600/60 hover:text-amber-300"
                  }`}
              >
                {selected ? "✓ " : ""}{skill}
              </button>
            );
          })}
        </div>
        {/* Custom skill input */}
        <div className="flex gap-2 mt-3">
          <input
            type="text"
            value={customSkillInput}
            onChange={(e) => setCustomSkillInput(e.target.value)}
            onKeyDown={handleCustomSkillKeyDown}
            placeholder="Свой навык (например: Заклинание теней)"
            className={`${inputClass(false)} text-sm py-2`}
          />
          <button
            type="button"
            onClick={addCustomSkill}
            className="px-4 py-2 bg-stone-800 hover:bg-amber-700 border border-stone-700 hover:border-amber-600 text-amber-300 text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap"
          >
            + Добавить
          </button>
        </div>

        {/* Custom skills chips */}
        {formData.skills.some((s) => !SKILLS_OPTIONS.includes(s)) && (
          <div className="flex flex-wrap gap-2 mt-3">
            {formData.skills
              .filter((s) => !SKILLS_OPTIONS.includes(s))
              .map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full bg-amber-600/20 border border-amber-600/50 text-amber-300 font-medium tracking-wide"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="text-amber-400/70 hover:text-red-400 cursor-pointer leading-none"
                    aria-label={`Удалить навык ${skill}`}
                  >
                    ×
                  </button>
                </span>
              ))}
          </div>
        )}

        {formData.skills.length > 0 && (
          <p className="text-xs text-amber-600/70 mt-2">
            Выбрано: {formData.skills.length} навык(ов)
          </p>
        )}
      </FormField>

      {/* Error message */}
      {status === "error" && (
        <div className="flex items-center gap-3 p-4 bg-red-950/50 border border-red-700/50 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
          <p className="text-red-300 text-sm">{errorMessage}</p>
        </div>
      )}

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full py-4 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 hover:from-amber-600 hover:via-amber-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-stone-950 font-black text-lg tracking-widest uppercase rounded-lg transition-all duration-300 shadow-lg hover:shadow-amber-500/30 cursor-pointer border border-amber-500/40 flex items-center justify-center gap-3"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Отправляем свиток...
            </>
          ) : (
            "⚔ Отправить заявку"
          )}
        </button>
      </div>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 bg-stone-900/70 border rounded-lg text-stone-100 placeholder-stone-600 focus:outline-none focus:ring-2 transition-all duration-200
    ${hasError
      ? "border-red-600/70 focus:ring-red-600/30 focus:border-red-500"
      : "border-stone-700/60 focus:ring-amber-600/30 focus:border-amber-600/60"
    }`;
}

function FormField({
  label,
  required,
  error,
  children,
  fieldId,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  fieldId?: string;
}) {
  return (
    <div id={fieldId ? `field-${fieldId}` : undefined} className="space-y-1.5 scroll-mt-24">
      <label className="block text-sm font-semibold text-amber-300/80 tracking-wide uppercase">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
          <AlertCircle className="w-3 h-3 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
