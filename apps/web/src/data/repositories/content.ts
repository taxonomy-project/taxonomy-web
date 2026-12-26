import { z } from 'zod';
import {
  AWARDS_PAGE_DATA,
  CERTIFICATIONS_PAGE_DATA,
  ECO_ENZYME_ORIGIN_DATA,
  ECO_ENZYME_PROCESS_DATA,
  HISTORY_PAGE_DATA,
  MISSION_PAGE_DATA,
  STORY_PAGE_DATA,
} from '../about';
import { HOME_CONTENT, type HomeContentData } from '../home';
import { CONTACT_INFO, POLICY_PAGES } from '../support';
import type {
  ContactFormPayload,
  ContactSubmitResult,
  PolicyPage,
} from '../types';
import { POLICY_SLUGS, type PolicyRouteSlug } from '../../lib/routes';

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Vui lòng nhập họ tên (tối thiểu 2 ký tự).')
    .max(100, 'Họ tên tối đa 100 ký tự.'),
  phone: z
    .string()
    .trim()
    .regex(/^(0|\+84)[0-9]{8,10}$/, 'Số điện thoại Việt Nam chưa hợp lệ.'),
  email: z.string().trim().email('Địa chỉ email chưa hợp lệ.'),
  subject: z.string().trim().max(160, 'Tiêu đề tối đa 160 ký tự.').optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Vui lòng nhập nội dung liên hệ (tối thiểu 10 ký tự).')
    .max(2000, 'Nội dung liên hệ tối đa 2000 ký tự.'),
});

export async function getHomeContent(): Promise<HomeContentData> {
  return HOME_CONTENT;
}

export async function getAboutContent() {
  return {
    story: STORY_PAGE_DATA,
    mission: MISSION_PAGE_DATA,
    history: HISTORY_PAGE_DATA,
    certifications: CERTIFICATIONS_PAGE_DATA,
    awards: AWARDS_PAGE_DATA,
    ecoOrigin: ECO_ENZYME_ORIGIN_DATA,
    ecoProcess: ECO_ENZYME_PROCESS_DATA,
    certBadges: HOME_CONTENT.certifications,
  };
}

export async function getPolicyBySlug(
  slug: string,
): Promise<PolicyPage | null> {
  if (!(POLICY_SLUGS as readonly string[]).includes(slug)) {
    return null;
  }
  return POLICY_PAGES[slug as PolicyRouteSlug] ?? null;
}

export function getContactInfo() {
  return CONTACT_INFO;
}

/**
 * Phase 1: Validates with Zod and returns a structured acknowledgement.
 * Track 3 swaps the inner implementation to Supabase RPC `submit_contact_message`
 * without changing any UI component code.
 */
export async function submitContact(
  payload: ContactFormPayload,
): Promise<ContactSubmitResult> {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      ok: false,
      message:
        parsed.error.issues[0]?.message ??
        'Thông tin liên hệ chưa hợp lệ. Vui lòng kiểm tra lại.',
    };
  }

  const suffix = String(Date.now()).slice(-6);
  return {
    ok: true,
    referenceId: `FW-${suffix}`,
    message:
      'Cảm ơn bạn đã gửi liên hệ tới FUWA3E! Đội ngũ CSKH sẽ phản hồi trong vòng 4 giờ làm việc.',
  };
}
