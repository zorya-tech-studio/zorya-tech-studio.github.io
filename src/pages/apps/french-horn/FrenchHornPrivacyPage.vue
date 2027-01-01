<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/french-horn/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('frenchHorn.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('frenchHorn.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('frenchHorn.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('frenchHorn.name') }} — {{ t('frenchHorn.subtitle') }}</p>
    <p class="updated-date">{{ t('frenchHorn.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('frenchHorn.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('frenchHorn.privacy.summary_b1') }}</li>
        <li>{{ t('frenchHorn.privacy.summary_b2') }}</li>
        <li>{{ t('frenchHorn.privacy.summary_b3') }}</li>
        <li>{{ t('frenchHorn.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.mic_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.mic_p1') }}</p>
      <p class="section-text">{{ t('frenchHorn.privacy.mic_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('frenchHorn.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.ads_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.ads_p1') }}</p>
      <p class="section-text">
        {{ t('frenchHorn.privacy.ads_p2') }}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          >policies.google.com/technologies/partner-sites</a
        >
      </p>
      <p class="section-text">{{ t('frenchHorn.privacy.ads_p3') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('frenchHorn.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('frenchHorn.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('frenchHorn.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
