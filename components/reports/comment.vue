<template>
  <b-row class="comment" cols="2">
    <b-col class="col-12 comment-title"> Comments </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Laboris nisi ut aliquip...
    </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Laboris nisi ut aliquip...
    </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Ut enim ad minim...
    </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Ut enim ad minim...
    </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Sed do eiusmod tempor...
    </b-col>
    <b-col class="comment-text">
      <b-img class="comment-icon" src="@/assets/icons/comment.svg" />
      Sed do eiusmod tempor...
    </b-col>
  </b-row>
</template>

<script>
import Distance from "@/assets/icons/distance";
import Report from "@/assets/icons/report";
export default {
  components: {
    Distance,
    Report,
  },
  props: ["cols"],
};
</script>

<style lang="sass">
.comment
  margin: 1rem
  .comment-title
    font-weight: 600
    font-size: 14px
    color: #001968
    margin-bottom: 1rem
  .comment-text
    font-weight: 500
    font-size: 14px
    color: #9D9D9D
    margin: 0.5rem 0
  .comment-icon
    margin-right: 1rem
</style>