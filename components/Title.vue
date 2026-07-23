<template>
  <div>
    <p class="title">{{ title }}</p>
    <div class="line" />
  </div>
</template>

<script>
export default {
  props: ["title"],
  components: {},
  methods: {},
};
</script>

<style lang="sass">
.title
  font-weight: bold
  font-size: 36px
  color: #FFFFFF
  margin: 0
.line
  width: 31px
  height: 3px
  background: #20CE88
  margin: -5px 0 2rem
</style>