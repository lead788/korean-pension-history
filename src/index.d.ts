export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestNpsJoinHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 시작 연월(YYYY-MM). 기본 1988-01 */
	from?: string;
	/** 조회 종료 연월(YYYY-MM). 기본 이번 달 */
	to?: string;
}
/** 연금 가입내역 조회 요청 */
export function requestNpsJoinHistory(input: RequestNpsJoinHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsJoinHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 가입내역 결과 조회 */
export function getNpsJoinHistory(input: GetNpsJoinHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsCareerHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 시작 연월(YYYY-MM). 기본 1988-01 */
	from?: string;
	/** 조회 종료 연월(YYYY-MM). 기본 이번 달 */
	to?: string;
}
/** 연금 경력 이력 조회 요청 */
export function requestNpsCareerHistory(input: RequestNpsCareerHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsCareerHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 경력 이력 결과 조회 */
export function getNpsCareerHistory(input: GetNpsCareerHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsCareerCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 연금산정용 가입내역 확인서 조회 요청 */
export function requestNpsCareerCert(input: RequestNpsCareerCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsCareerCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 연금산정용 가입내역 확인서 결과 조회 */
export function getNpsCareerCert(input: GetNpsCareerCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsLumpSumCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 일시금 지급내역 조회 요청 */
export function requestNpsLumpSumCert(input: RequestNpsLumpSumCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsLumpSumCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 일시금 지급내역 결과 조회 */
export function getNpsLumpSumCert(input: GetNpsLumpSumCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsPensionPaymentCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 수급증명서 재 조회 요청 */
export function requestNpsPensionPaymentCert(input: RequestNpsPensionPaymentCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsPensionPaymentCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 수급증명서 재 결과 조회 */
export function getNpsPensionPaymentCert(input: GetNpsPensionPaymentCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsPensionTaxCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 귀속연도 4자리. 기본 작년 */
	year?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 연금소득 원천징수영수증 조회 요청 */
export function requestNpsPensionTaxCert(input: RequestNpsPensionTaxCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsPensionTaxCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 연금소득 원천징수영수증 결과 조회 */
export function getNpsPensionTaxCert(input: GetNpsPensionTaxCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsRehabilitationCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 개인회생 신청용 확인서 조회 요청 */
export function requestNpsRehabilitationCert(input: RequestNpsRehabilitationCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsRehabilitationCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 개인회생 신청용 확인서 결과 조회 */
export function getNpsRehabilitationCert(input: GetNpsRehabilitationCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForNpsJoinHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsCareerHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsCareerCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsLumpSumCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsPensionPaymentCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsPensionTaxCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsRehabilitationCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestNpsJoinHistory(input: RequestNpsJoinHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsJoinHistory(input: GetNpsJoinHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsCareerHistory(input: RequestNpsCareerHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsCareerHistory(input: GetNpsCareerHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsCareerCert(input: RequestNpsCareerCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsCareerCert(input: GetNpsCareerCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsLumpSumCert(input: RequestNpsLumpSumCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsLumpSumCert(input: GetNpsLumpSumCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsPensionPaymentCert(input: RequestNpsPensionPaymentCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsPensionPaymentCert(input: GetNpsPensionPaymentCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsPensionTaxCert(input: RequestNpsPensionTaxCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsPensionTaxCert(input: GetNpsPensionTaxCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsRehabilitationCert(input: RequestNpsRehabilitationCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsRehabilitationCert(input: GetNpsRehabilitationCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForNpsJoinHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsCareerHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsCareerCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsLumpSumCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsPensionPaymentCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsPensionTaxCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsRehabilitationCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestNpsJoinHistory;
export default main;
