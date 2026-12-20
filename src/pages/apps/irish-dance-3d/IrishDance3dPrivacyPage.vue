<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/irish-dance-3d/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('irishDance3d.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('irishDance3d.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('irishDance3d.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('irishDance3d.name') }} — {{ t('irishDance3d.subtitle') }}</p>
    <p class="updated-date">{{ t('irishDance3d.privacy.updated') }}: 2026-12-20</p>
    <p class="intro-text">{{ t('irishDance3d.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('irishDance3d.privacy.summary_b1') }}</li>
        <li>{{ t('irishDance3d.privacy.summary_b2') }}</li>
        <li>{{ t('irishDance3d.privacy.summary_b3') }}</li>
        <li>{{ t('irishDance3d.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('irishDance3d.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.ads_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.ads_p1') }}</p>
      <p class="section-text">
        {{ t('irishDance3d.privacy.ads_p2') }}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          >policies.google.com/technologies/partner-sites</a
        >
      </p>
      <p class="section-text">{{ t('irishDance3d.privacy.ads_p3') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('irishDance3d.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('irishDance3d.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('irishDance3d.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
