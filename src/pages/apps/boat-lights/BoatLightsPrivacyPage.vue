<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/boat-lights/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('boatLights.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('boatLights.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('boatLights.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('boatLights.name') }} - {{ t('boatLights.subtitle') }}</p>
    <p class="updated-date">{{ t('boatLights.privacy.updated') }}: 2026-12-17</p>
    <p class="intro-text">{{ t('boatLights.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('boatLights.privacy.summary_b1') }}</li>
        <li>{{ t('boatLights.privacy.summary_b2') }}</li>
        <li>{{ t('boatLights.privacy.summary_b3') }}</li>
        <li>{{ t('boatLights.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('boatLights.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.backup_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.backup_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.crash_title') }}</h2>
      <p class="section-text">
        {{ t('boatLights.privacy.crash_p1') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.ads_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.ads_p1') }}</p>
      <p class="section-text">
        {{ t('boatLights.privacy.ads_p2') }}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          >policies.google.com/technologies/partner-sites</a
        >
      </p>
      <p class="section-text">{{ t('boatLights.privacy.ads_p3') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.sbf_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.sbf_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('boatLights.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('boatLights.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
