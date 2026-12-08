'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestNpsJoinHistory: { path: "/rest/req_nps_join_history", method: "POST" },
	getNpsJoinHistory: { path: "/rest/get_nps_join_history", method: "POST" },
	requestNpsCareerHistory: { path: "/rest/req_nps_career_history", method: "POST" },
	getNpsCareerHistory: { path: "/rest/get_nps_career_history", method: "POST" },
	requestNpsCareerCert: { path: "/rest/req_nps_career_cert", method: "POST" },
	getNpsCareerCert: { path: "/rest/get_nps_career_cert", method: "POST" },
	requestNpsLumpSumCert: { path: "/rest/req_nps_lump_sum_cert", method: "POST" },
	getNpsLumpSumCert: { path: "/rest/get_nps_lump_sum_cert", method: "POST" },
	requestNpsPensionPaymentCert: { path: "/rest/req_nps_pension_payment_cert", method: "POST" },
	getNpsPensionPaymentCert: { path: "/rest/get_nps_pension_payment_cert", method: "POST" },
	requestNpsPensionTaxCert: { path: "/rest/req_nps_pension_tax_cert", method: "POST" },
	getNpsPensionTaxCert: { path: "/rest/get_nps_pension_tax_cert", method: "POST" },
	requestNpsRehabilitationCert: { path: "/rest/req_nps_rehabilitation_cert", method: "POST" },
	getNpsRehabilitationCert: { path: "/rest/get_nps_rehabilitation_cert", method: "POST" },
};

/** 연금 가입내역 조회 요청 */
function requestNpsJoinHistory(input, options) {
	return request(OPS.requestNpsJoinHistory, input, options);
}

/** 연금 가입내역 결과 조회 */
function getNpsJoinHistory(input, options) {
	return request(OPS.getNpsJoinHistory, input, options);
}

/** 연금 경력 이력 조회 요청 */
function requestNpsCareerHistory(input, options) {
	return request(OPS.requestNpsCareerHistory, input, options);
}

/** 연금 경력 이력 결과 조회 */
function getNpsCareerHistory(input, options) {
	return request(OPS.getNpsCareerHistory, input, options);
}

/** 연금 연금산정용 가입내역 확인서 조회 요청 */
function requestNpsCareerCert(input, options) {
	return request(OPS.requestNpsCareerCert, input, options);
}

/** 연금 연금산정용 가입내역 확인서 결과 조회 */
function getNpsCareerCert(input, options) {
	return request(OPS.getNpsCareerCert, input, options);
}

/** 연금 일시금 지급내역 조회 요청 */
function requestNpsLumpSumCert(input, options) {
	return request(OPS.requestNpsLumpSumCert, input, options);
}

/** 연금 일시금 지급내역 결과 조회 */
function getNpsLumpSumCert(input, options) {
	return request(OPS.getNpsLumpSumCert, input, options);
}

/** 연금 수급증명서 재 조회 요청 */
function requestNpsPensionPaymentCert(input, options) {
	return request(OPS.requestNpsPensionPaymentCert, input, options);
}

/** 연금 수급증명서 재 결과 조회 */
function getNpsPensionPaymentCert(input, options) {
	return request(OPS.getNpsPensionPaymentCert, input, options);
}

/** 연금 연금소득 원천징수영수증 조회 요청 */
function requestNpsPensionTaxCert(input, options) {
	return request(OPS.requestNpsPensionTaxCert, input, options);
}

/** 연금 연금소득 원천징수영수증 결과 조회 */
function getNpsPensionTaxCert(input, options) {
	return request(OPS.getNpsPensionTaxCert, input, options);
}

/** 연금 개인회생 신청용 확인서 조회 요청 */
function requestNpsRehabilitationCert(input, options) {
	return request(OPS.requestNpsRehabilitationCert, input, options);
}

/** 연금 개인회생 신청용 확인서 결과 조회 */
function getNpsRehabilitationCert(input, options) {
	return request(OPS.getNpsRehabilitationCert, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsJoinHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsJoinHistory({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsCareerHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsCareerHistory({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsCareerCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsCareerCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsLumpSumCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsLumpSumCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsPensionPaymentCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsPensionPaymentCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsPensionTaxCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsPensionTaxCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsRehabilitationCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsRehabilitationCert({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestNpsJoinHistory: bind(requestNpsJoinHistory),
		getNpsJoinHistory: bind(getNpsJoinHistory),
		requestNpsCareerHistory: bind(requestNpsCareerHistory),
		getNpsCareerHistory: bind(getNpsCareerHistory),
		requestNpsCareerCert: bind(requestNpsCareerCert),
		getNpsCareerCert: bind(getNpsCareerCert),
		requestNpsLumpSumCert: bind(requestNpsLumpSumCert),
		getNpsLumpSumCert: bind(getNpsLumpSumCert),
		requestNpsPensionPaymentCert: bind(requestNpsPensionPaymentCert),
		getNpsPensionPaymentCert: bind(getNpsPensionPaymentCert),
		requestNpsPensionTaxCert: bind(requestNpsPensionTaxCert),
		getNpsPensionTaxCert: bind(getNpsPensionTaxCert),
		requestNpsRehabilitationCert: bind(requestNpsRehabilitationCert),
		getNpsRehabilitationCert: bind(getNpsRehabilitationCert),
		waitForNpsJoinHistory: function (id, options) { return waitForNpsJoinHistory(id, Object.assign({}, base, options)); },
		waitForNpsCareerHistory: function (id, options) { return waitForNpsCareerHistory(id, Object.assign({}, base, options)); },
		waitForNpsCareerCert: function (id, options) { return waitForNpsCareerCert(id, Object.assign({}, base, options)); },
		waitForNpsLumpSumCert: function (id, options) { return waitForNpsLumpSumCert(id, Object.assign({}, base, options)); },
		waitForNpsPensionPaymentCert: function (id, options) { return waitForNpsPensionPaymentCert(id, Object.assign({}, base, options)); },
		waitForNpsPensionTaxCert: function (id, options) { return waitForNpsPensionTaxCert(id, Object.assign({}, base, options)); },
		waitForNpsRehabilitationCert: function (id, options) { return waitForNpsRehabilitationCert(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestNpsJoinHistory;
module.exports.default = requestNpsJoinHistory;
Object.assign(module.exports, { requestNpsJoinHistory, getNpsJoinHistory, requestNpsCareerHistory, getNpsCareerHistory, requestNpsCareerCert, getNpsCareerCert, requestNpsLumpSumCert, getNpsLumpSumCert, requestNpsPensionPaymentCert, getNpsPensionPaymentCert, requestNpsPensionTaxCert, getNpsPensionTaxCert, requestNpsRehabilitationCert, getNpsRehabilitationCert, waitForNpsJoinHistory, waitForNpsCareerHistory, waitForNpsCareerCert, waitForNpsLumpSumCert, waitForNpsPensionPaymentCert, waitForNpsPensionTaxCert, waitForNpsRehabilitationCert, createClient, ApickError });
