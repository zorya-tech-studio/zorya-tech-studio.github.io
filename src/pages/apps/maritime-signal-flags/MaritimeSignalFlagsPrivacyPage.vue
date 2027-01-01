<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/maritime-signal-flags/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('maritimeSignalFlags.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('maritimeSignalFlags.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('maritimeSignalFlags.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">
      {{ t('maritimeSignalFlags.name') }} — {{ t('maritimeSignalFlags.subtitle') }}
    </p>
    <p class="updated-date">{{ t('maritimeSignalFlags.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('maritimeSignalFlags.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('maritimeSignalFlags.privacy.summary_b1') }}</li>
        <li>{{ t('maritimeSignalFlags.privacy.summary_b2') }}</li>
        <li>{{ t('maritimeSignalFlags.privacy.summary_b3') }}</li>
        <li>{{ t('maritimeSignalFlags.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('maritimeSignalFlags.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('maritimeSignalFlags.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('maritimeSignalFlags.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
