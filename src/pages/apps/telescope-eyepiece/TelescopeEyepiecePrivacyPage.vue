<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/telescope-eyepiece/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('telescopeEyepiece.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('telescopeEyepiece.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('telescopeEyepiece.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">
      {{ t('telescopeEyepiece.name') }} — {{ t('telescopeEyepiece.subtitle') }}
    </p>
    <p class="updated-date">{{ t('telescopeEyepiece.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('telescopeEyepiece.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('telescopeEyepiece.privacy.summary_b1') }}</li>
        <li>{{ t('telescopeEyepiece.privacy.summary_b2') }}</li>
        <li>{{ t('telescopeEyepiece.privacy.summary_b3') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.ads_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.ads_p1') }}</p>
      <p class="section-text">
        {{ t('telescopeEyepiece.privacy.ads_p2') }}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          >policies.google.com/technologies/partner-sites</a
        >
      </p>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.ads_p3') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('telescopeEyepiece.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('telescopeEyepiece.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('telescopeEyepiece.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
