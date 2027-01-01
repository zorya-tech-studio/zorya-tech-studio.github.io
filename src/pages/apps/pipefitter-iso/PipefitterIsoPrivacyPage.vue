<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/pipefitter-iso/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('pipefitterIso.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('pipefitterIso.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('pipefitterIso.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('pipefitterIso.name') }} — {{ t('pipefitterIso.subtitle') }}</p>
    <p class="updated-date">{{ t('pipefitterIso.privacy.updated') }}: 2027-01-01</p>
    <p class="intro-text">{{ t('pipefitterIso.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('pipefitterIso.privacy.summary_b1') }}</li>
        <li>{{ t('pipefitterIso.privacy.summary_b2') }}</li>
        <li>{{ t('pipefitterIso.privacy.summary_b3') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('pipefitterIso.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.photos_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.photos_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.purchase_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.purchase_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('pipefitterIso.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('pipefitterIso.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('pipefitterIso.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
