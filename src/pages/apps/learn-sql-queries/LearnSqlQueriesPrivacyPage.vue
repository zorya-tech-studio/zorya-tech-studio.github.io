<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const locale = computed(() => route.params.locale || 'uk')
const homeUrl = computed(() => `/${locale.value}`)
const otherLocale = computed(() => (locale.value === 'uk' ? 'en' : 'uk'))
const otherLocaleUrl = computed(() => `/${otherLocale.value}/learn-sql-queries/privacy-policy`)
const otherLocaleLabel = computed(() => (locale.value === 'uk' ? 'EN' : 'UK'))
</script>

<template>
  <div class="privacy-page">
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <router-link :to="homeUrl">{{ t('breadcrumb.home') }}</router-link>
      <span class="breadcrumb-sep">/</span>
      <span>{{ t('learnSqlQueries.name') }}</span>
      <span class="breadcrumb-sep">/</span>
      <span class="breadcrumb-current">{{ t('learnSqlQueries.privacy.title') }}</span>
    </nav>

    <div class="page-header">
      <h1 class="page-title">{{ t('learnSqlQueries.privacy.title') }}</h1>
      <div class="header-actions">
        <router-link :to="otherLocaleUrl" class="lang-toggle" :aria-label="t('nav.switch_lang')">
          {{ otherLocaleLabel }}
        </router-link>
      </div>
    </div>

    <p class="app-label">{{ t('learnSqlQueries.name') }} — {{ t('learnSqlQueries.subtitle') }}</p>
    <p class="updated-date">{{ t('learnSqlQueries.privacy.updated') }}: 2026-12-31</p>
    <p class="intro-text">{{ t('learnSqlQueries.privacy.intro') }}</p>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.summary_title') }}</h2>
      <ul class="permissions-list">
        <li>{{ t('learnSqlQueries.privacy.summary_b1') }}</li>
        <li>{{ t('learnSqlQueries.privacy.summary_b2') }}</li>
        <li>{{ t('learnSqlQueries.privacy.summary_b3') }}</li>
        <li>{{ t('learnSqlQueries.privacy.summary_b4') }}</li>
      </ul>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.files_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.files_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.storage_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.storage_p1') }}</p>
      <p class="section-text">{{ t('learnSqlQueries.privacy.storage_p2') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.ads_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.ads_p1') }}</p>
      <p class="section-text">
        {{ t('learnSqlQueries.privacy.ads_p2') }}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
          >policies.google.com/technologies/partner-sites</a
        >
      </p>
      <p class="section-text">{{ t('learnSqlQueries.privacy.ads_p3') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.crash_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.crash_p1') }}</p>
      <p class="section-text">
        {{ t('learnSqlQueries.privacy.crash_p2') }}
        <a
          href="https://firebase.google.com/support/privacy"
          target="_blank"
          rel="noopener noreferrer"
          >firebase.google.com/support/privacy</a
        >
      </p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.notifications_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.notifications_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.rating_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.rating_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.permissions_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.permissions_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.feedback_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.feedback_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.children_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.children_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.changes_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.changes_p1') }}</p>
    </div>
    <div class="policy-section">
      <h2 class="section-heading">{{ t('learnSqlQueries.privacy.contact_title') }}</h2>
      <p class="section-text">{{ t('learnSqlQueries.privacy.contact_text') }}</p>
      <a href="mailto:zoryatechstudio@gmail.com" class="contact-email">
        zoryatechstudio@gmail.com
      </a>
    </div>
  </div>
</template>
