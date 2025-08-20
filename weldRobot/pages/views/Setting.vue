<template>
	<view class="main">
		<view class="sidebar">
			<view class="sidebar-a">
				<view v-for="item in menuList" :key="item.path" class="menu-item"
					:class="{ active: isActive(item.path) }" @click="navigate(item.path)">
					<l-icon :name="item.icon" class="menu-icon" :color="isActive(item.path) ? '#f00' : '#000'" />
					<text class="menu-text">{{ item.name }}</text>
				</view>
			</view>
		</view>
		<view class="content">
			<weld-config v-if="currentView==='WeldConfig'"></weld-config>
			<reset-arm v-if="currentView==='ResetArm'"></reset-arm>
		</view>
	</view>
</template>

<script>
	import SvgIcon from '@/components/svg-icon/index.vue';
	import WeldConfig from '@/pages/views/WeldConfig.vue';
	import ResetArm from '@/components/reset-arm/index.vue';
	export default {
		name: 'About-Index',
		components: {
			SvgIcon,
			WeldConfig,
			ResetArm
		},
		data() {
			return {
				menuList: [{
						name: '工艺包参数管理',
						path: 'WeldConfig',
						icon: 'ant-design:appstore-outlined'
					},
					{
						name: '初始位姿校订',
						path: 'ResetArm',
						icon: 'ant-design:appstore-outlined'
					}
				],
				currentView: 'WeldConfig',
				statusBarHeight: 0
			};
		},
		
		methods: {
			handleUpdate(data) {
				if (data) {
					console.log("监听到" + data);
					this.currentView = 'WeldConfig';
				}
			},
			navigate(path) {
				this.currentView = path;
			},
			isActive(path) {
				return this.currentView === path;
			},
			handleNevigate(path) {
				console.log('path', path);
				this.currentView = path;
			}
		}

	}
</script>

<style scoped>
	.main {
		display: flex;
		height: 100%;
		/* 占满全屏 */
		width: 100%;
		background-color: #f5f5f5;
	}

	/* 侧边栏 */
	.sidebar {
		width: fit-content;
		background-color: #fff;
		color: #fff;
		
		border-right: 1rpx solid #3c3c3c;
		/* box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1); */
	}



	/* 内容区 */
	.content {
		flex: 1;
		background-color: #ffffff;
		height: 100%;
		width: 100%;
	}

	.bg-white {
		background-color: white;

		flex-direction: column;
	}

	.bg-black {
		background-color: black;
		min-height: 100vh;
		color: white;
		/* 黑背景文字白色 */
	}

	.sidebar-a {
		margin-top: 40rpx;
		/* border-bottom: 1rpx solid #000000; */
	}

	.menu-item {
		width: 300rpx;
		margin: 10rpx 0rpx;
		display: flex;
		align-items: center;
		color: #666;
		font-size: 24rpx;
		transition: color 0.3s;
		padding-left: 60rpx;
		margin-bottom: 30rpx;
	}

	/* 增加父选择器提高优先级 */
	.menu-item .l-svg {
		flex: unset !important;
		/* 覆盖组件自带的 flex:1 */
		/* width: 40rpx !important; */
		/* 固定宽度 */
		/* height: 40rpx !important; */
		/* 固定高度 */
		/* flex-shrink: 0 !important; */
		/* 防止缩小 */
		 vertical-align: middle !important; /* 上下居中 */
	}

	.menu-item.active {
		color: #f9001d;
	}

	.menu-icon {
		width: 50rpx;
		height: 50rpx;
		margin-right: 15rpx;
	}

	.menu-text {
		text-align: center;
	}
</style>