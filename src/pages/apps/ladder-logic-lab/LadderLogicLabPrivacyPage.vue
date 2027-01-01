<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/ladder-logic-lab/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('ladderLogicLab.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('ladderLogicLab.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('ladderLogicLab.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('ladderLogicLab.name') }} — {{ t('ladderLogicLab.subtitle') }}</p>
    <p class="updated-date">{{ t('ladderLogicLab.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('ladderLogicLab.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('ladderLogicLab.privacy.summary_b1') }}</li>
        <li>{{ t('ladderLogicLab.privacy.summary_b2') }}</li>
        <li>{{ t('ladderLogicLab.privacy.summary_b3') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('ladderLogicLab.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.purchase_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.purchase_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('ladderLogicLab.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('ladderLogicLab.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('ladderLogicLab.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
