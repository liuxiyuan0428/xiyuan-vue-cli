<template>
  <div class="compare-page">
    <h1>电商比价</h1>
    <form @submit.prevent="onSearch">
      <input v-model.trim="keyword" type="text" placeholder="输入商品关键词，如：iPhone 15" />
      <button type="submit" :disabled="loading || !keyword">搜索</button>
    </form>

    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="loading">查询中...</div>

    <ul v-if="!loading && results.length">
      <li v-for="item in results" :key="item.id" class="result-item">
        <a :href="item.url" target="_blank" rel="noopener">{{ item.title }}</a>
        <div class="meta">
          <span class="price">￥{{ formatPrice(item.price) }}</span>
          <span class="source">{{ item.source }}</span>
        </div>
      </li>
    </ul>

    <div v-else-if="!loading">暂无结果</div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'ComparePage',
  data() {
    return {
      keyword: '',
      loading: false,
      error: '',
      results: []
    };
  },
  methods: {
    async onSearch() {
      if (!this.keyword) return;
      this.loading = true;
      this.error = '';
      this.results = [];
      try {
        const { data } = await axios.get('/api/compare', {
          params: { q: this.keyword }
        });
        this.results = Array.isArray(data?.items) ? data.items : [];
      } catch (e) {
        this.error = e?.response?.data?.message || e.message || '查询失败';
      } finally {
        this.loading = false;
      }
    },
    formatPrice(v) {
      const n = Number(v);
      if (Number.isNaN(n)) return v;
      return n.toFixed(2);
    }
  }
};
</script>

<style scoped>
.compare-page { padding: 16px; }
form { display: flex; gap: 8px; margin-bottom: 16px; }
input { flex: 1; padding: 8px; }
button { padding: 8px 12px; }
.result-item { padding: 12px 0; border-bottom: 1px solid #eee; }
.meta { color: #666; font-size: 12px; margin-top: 4px; display: flex; gap: 8px; }
.price { color: #e11; font-weight: bold; }
.error { color: #d00; margin: 8px 0; }
</style>