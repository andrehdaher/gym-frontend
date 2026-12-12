import type { PackageId, SubscriptionPlan } from "../types/settings";

export const subscriptionPackages: Record<PackageId, SubscriptionPlan> = {
  monthly: {
    id: "monthly", name: "باقة شهرية", prices: { USD: 199 }, isActive: true,
    features: ["دخول غير محدود للنادي", "أجهزة القوة والكارديو", "تقييم لياقة عند الاشتراك"],
  },
  semiAnnual: {
    id: "semiAnnual", name: "باقة نصف سنوية", prices: { USD: 499 }, isActive: true,
    features: ["دخول مفتوح لجميع الأقسام", "حصص جماعية بلا حدود", "قياس تقدمك كل شهر"],
  },
  annual: {
    id: "annual", name: "باقة سنوية", prices: { USD: 1699 }, isActive: true,
    features: ["جميع مزايا الباقة نصف السنوية", "جلستان مع مدرب شخصي", "تجميد الاشتراك حتى 30 يومًا"],
  },
};
