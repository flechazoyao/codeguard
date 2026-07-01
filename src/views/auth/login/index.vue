<!-- 登录页面 -->
<template>
  <div class="login-page">
    <!-- 背景装饰 -->
    <div class="bg-effects">
      <div class="bg-gradient"></div>
      <div class="bg-grid"></div>
      <div class="bg-glow glow-1"></div>
      <div class="bg-glow glow-2"></div>
      <div class="bg-glow glow-3"></div>
    </div>

    <!-- 主容器 -->
    <div class="login-container">
      <!-- 左侧品牌展示 -->
      <div class="brand-panel">
        <div class="brand-content">
          <!-- Logo -->
          <div class="logo-wrap">
            <div class="logo-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div class="logo-text">
              <h1>CodeGuard</h1>
              <span>AI Code Quality Platform</span>
            </div>
          </div>

          <!-- 主标语 -->
          <div class="hero-text">
            <h2>
              让每一行代码
              <br />
              <span class="gradient-text">都值得信赖</span>
            </h2>
            <p>
              基于 AI 的智能代码质量管控平台，帮助团队在开发流程中
              自动发现并修复代码问题，保障软件质量与安全。
            </p>
          </div>

          <!-- 特性列表 -->
          <div class="feature-list">
            <div class="feature-item">
              <div class="feature-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="feature-info">
                <h4>极速检测</h4>
                <p>毫秒级响应，实时反馈代码质量</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="feature-info">
                <h4>智能分析</h4>
                <p>深度学习算法，精准定位问题根源</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path
                    d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <polyline
                    points="22 4 12 14.01 9 11.01"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="feature-info">
                <h4>一键修复</h4>
                <p>智能建议与自动修复，提升开发效率</p>
              </div>
            </div>
          </div>

          <!-- 统计数据 -->
          <div class="stats-row">
            <div class="stat-item">
              <div class="stat-value">1000+</div>
              <div class="stat-label">内置规则</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-value">99.9%</div>
              <div class="stat-label">检测准确率</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-value">&lt;50ms</div>
              <div class="stat-label">扫描速度</div>
            </div>
          </div>
        </div>

        <!-- 装饰元素 -->
        <div class="deco-lines">
          <div class="line line-1"></div>
          <div class="line line-2"></div>
          <div class="line line-3"></div>
        </div>
      </div>

      <!-- 右侧登录表单 -->
      <div class="form-panel">
        <div class="form-card">
          <div class="form-header">
            <div class="form-badge">
              <span class="badge-dot"></span>
              <span>欢迎回来</span>
            </div>
            <h2>登录您的账号</h2>
            <p>选择账号类型，快速开始代码质量管控之旅</p>
          </div>

          <ElForm
            ref="formRef"
            :model="formData"
            :rules="rules"
            :key="formKey"
            class="login-form"
            @keyup.enter="handleSubmit"
          >
            <ElFormItem prop="account">
              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">账号类型</span>
                </label>
                <ElSelect v-model="formData.account" @change="setupAccount" class="form-select">
                  <ElOption
                    v-for="account in accounts"
                    :key="account.key"
                    :label="account.label"
                    :value="account.key"
                  >
                    <span>{{ account.label }}</span>
                  </ElOption>
                </ElSelect>
              </div>
            </ElFormItem>

            <ElFormItem prop="username">
              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">用户名</span>
                </label>
                <div class="input-wrapper">
                  <div class="input-prefix">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path
                        d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <circle cx="12" cy="7" r="4" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </div>
                  <ElInput
                    :placeholder="$t('login.placeholder.username')"
                    v-model.trim="formData.username"
                    class="form-input"
                  />
                </div>
              </div>
            </ElFormItem>

            <ElFormItem prop="password">
              <div class="input-group">
                <label class="input-label">
                  <span class="label-text">密码</span>
                </label>
                <div class="input-wrapper">
                  <div class="input-prefix">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <rect
                        x="3"
                        y="11"
                        width="18"
                        height="11"
                        rx="2"
                        ry="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M7 11V7a5 5 0 0 1 10 0v4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <ElInput
                    :placeholder="$t('login.placeholder.password')"
                    v-model.trim="formData.password"
                    type="password"
                    autocomplete="off"
                    show-password
                    class="form-input"
                  />
                </div>
              </div>
            </ElFormItem>

            <!-- 滑动验证 -->
            <div class="verify-section">
              <div class="drag-verify-wrap" :class="{ error: !isPassing && isClickPass }">
                <ArtDragVerify
                  ref="dragVerify"
                  v-model:value="isPassing"
                  :text="$t('login.sliderText')"
                  textColor="#6b7280"
                  :successText="$t('login.sliderSuccessText')"
                  progressBarBg="linear-gradient(90deg, #6366f1, #8b5cf6)"
                  background="#f3f4f6"
                  handlerBg="#ffffff"
                  handlerBorderColor="#e5e7eb"
                />
              </div>
              <p v-if="!isPassing && isClickPass" class="verify-error"> 请完成滑动验证 </p>
            </div>

            <div class="form-options">
              <label class="checkbox-wrap">
                <ElCheckbox v-model="formData.rememberPassword" />
                <span>记住密码</span>
              </label>
              <RouterLink class="forgot-link" :to="{ name: 'ForgetPassword' }">
                忘记密码?
              </RouterLink>
            </div>

            <ElButton class="login-btn" type="primary" @click="handleSubmit" :loading="loading">
              <template v-if="!loading">
                <span>{{ $t('login.btnText') }}</span>
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10h12m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </template>
            </ElButton>

            <div class="form-divider">
              <span>或者</span>
            </div>

            <div class="social-login">
              <button class="social-btn" type="button">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.341-3.369-1.341-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"
                  />
                </svg>
              </button>
              <button class="social-btn" type="button">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M20.283 10.356h-8.327v3.451h4.792c-.446 2.193-2.313 3.453-4.792 3.453a5.27 5.27 0 0 1-5.279-5.28 5.27 5.27 0 0 1 5.279-5.279c1.259 0 2.397.447 3.29 1.178l2.6-2.599c-1.584-1.381-3.615-2.233-5.89-2.233a8.908 8.908 0 0 0-8.934 8.934 8.907 8.907 0 0 0 8.934 8.934c4.467 0 8.529-3.249 8.529-8.934 0-.528-.081-1.097-.202-1.625z"
                  />
                </svg>
              </button>
              <button class="social-btn" type="button">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
                  />
                </svg>
              </button>
            </div>

            <div class="form-footer">
              <span>还没有账号?</span>
              <RouterLink class="register-link" :to="{ name: 'Register' }"> 立即注册 </RouterLink>
            </div>
          </ElForm>
        </div>

        <!-- 版权信息 -->
        <div class="copyright">
          <p>© 2024 CodeGuard. All rights reserved.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import AppConfig from '@/config'
  import { useUserStore } from '@/store/modules/user'
  import { useI18n } from 'vue-i18n'
  import { HttpError } from '@/utils/http/error'
  import { fetchLogin } from '@/api/auth'
  import { ElNotification, type FormInstance, type FormRules } from 'element-plus'
  import { useSettingStore } from '@/store/modules/setting'

  defineOptions({ name: 'Login' })

  const settingStore = useSettingStore()
  const { isDark } = storeToRefs(settingStore)
  const { t, locale } = useI18n()
  const formKey = ref(0)

  watch(locale, () => {
    formKey.value++
  })

  type AccountKey = 'super' | 'admin' | 'user'

  export interface Account {
    key: AccountKey
    label: string
    userName: string
    password: string
    roles: string[]
  }

  const accounts = computed<Account[]>(() => [
    {
      key: 'super',
      label: t('login.roles.super'),
      userName: 'Super',
      password: '123456',
      roles: ['R_SUPER']
    },
    {
      key: 'admin',
      label: t('login.roles.admin'),
      userName: 'Admin',
      password: '123456',
      roles: ['R_ADMIN']
    },
    {
      key: 'user',
      label: t('login.roles.user'),
      userName: 'User',
      password: '123456',
      roles: ['R_USER']
    }
  ])

  const dragVerify = ref()

  const userStore = useUserStore()
  const router = useRouter()
  const route = useRoute()
  const isPassing = ref(false)
  const isClickPass = ref(false)

  const systemName = AppConfig.systemInfo.name
  const formRef = ref<FormInstance>()

  const formData = reactive({
    account: '',
    username: '',
    password: '',
    rememberPassword: true
  })

  const rules = computed<FormRules>(() => ({
    username: [{ required: true, message: t('login.placeholder.username'), trigger: 'blur' }],
    password: [{ required: true, message: t('login.placeholder.password'), trigger: 'blur' }]
  }))

  const loading = ref(false)

  onMounted(() => {
    setupAccount('super')
  })

  const setupAccount = (key: AccountKey) => {
    const selectedAccount = accounts.value.find((account: Account) => account.key === key)
    formData.account = key
    formData.username = selectedAccount?.userName ?? ''
    formData.password = selectedAccount?.password ?? ''
  }

  const handleSubmit = async () => {
    if (!formRef.value) return

    try {
      const valid = await formRef.value.validate()
      if (!valid) return

      if (!isPassing.value) {
        isClickPass.value = true
        return
      }

      loading.value = true

      const { username, password } = formData

      const { token, refreshToken } = await fetchLogin({
        userName: username,
        password
      })

      if (!token) {
        throw new Error('Login failed - no token received')
      }

      userStore.setToken(token, refreshToken)
      userStore.setLoginStatus(true)

      showLoginSuccessNotice()

      const redirect = route.query.redirect as string
      router.push(redirect || '/codeguard/dashboard')
    } catch (error) {
      if (error instanceof HttpError) {
      } else {
        console.error('[Login] Unexpected error:', error)
      }
    } finally {
      loading.value = false
      resetDragVerify()
    }
  }

  const resetDragVerify = () => {
    dragVerify.value.reset()
  }

  const showLoginSuccessNotice = () => {
    setTimeout(() => {
      ElNotification({
        title: t('login.success.title'),
        type: 'success',
        duration: 2500,
        zIndex: 10000,
        message: `${t('login.success.message')}, ${systemName}!`
      })
    }, 1000)
  }
</script>

<style lang="scss" scoped>
  .login-page {
    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    background: #f8fafc;
  }

  // 背景效果
  .bg-effects {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  .bg-gradient {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse at top left, rgba(99, 102, 241, 0.08), transparent 50%),
      radial-gradient(ellipse at bottom right, rgba(139, 92, 246, 0.08), transparent 50%);
  }

  .bg-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
  }

  .bg-glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.4;
    animation: float 12s ease-in-out infinite;

    &.glow-1 {
      width: 400px;
      height: 400px;
      background: rgba(99, 102, 241, 0.15);
      top: -100px;
      right: 10%;
      animation-delay: 0s;
    }

    &.glow-2 {
      width: 300px;
      height: 300px;
      background: rgba(139, 92, 246, 0.12);
      bottom: 10%;
      left: 5%;
      animation-delay: -4s;
    }

    &.glow-3 {
      width: 250px;
      height: 250px;
      background: rgba(236, 72, 153, 0.1);
      top: 40%;
      right: 30%;
      animation-delay: -8s;
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translate(0, 0) scale(1);
    }
    33% {
      transform: translate(30px, -20px) scale(1.05);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.95);
    }
  }

  // 主容器
  .login-container {
    position: relative;
    z-index: 1;
    display: flex;
    max-width: 1400px;
    height: 100vh;
    margin: 0 auto;
    padding: 24px;
    gap: 24px;
  }

  // 左侧品牌面板
  .brand-panel {
    position: relative;
    flex: 1.2;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 28px;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
    overflow: hidden;
    box-shadow:
      0 20px 60px -20px rgba(99, 102, 241, 0.5),
      0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  }

  // 品牌面板的纹理叠加
  .brand-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.15) 0%, transparent 40%),
      radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 35%);
    pointer-events: none;
  }

  // 品牌面板的网格纹理
  .brand-panel::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
    background-size: 40px 40px;
    mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
    pointer-events: none;
  }

  .brand-content {
    position: relative;
    z-index: 10;
    width: 100%;
    max-width: 480px;
    padding: 48px;
    color: #fff;
  }

  // Logo
  .logo-wrap {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 48px;
  }

  .logo-icon {
    width: 52px;
    height: 52px;
    background: rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(10px);
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.2);

    svg {
      width: 26px;
      height: 26px;
    }
  }

  .logo-text {
    h1 {
      font-size: 22px;
      font-weight: 700;
      margin: 0;
      letter-spacing: -0.3px;
    }

    span {
      font-size: 12px;
      opacity: 0.7;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
  }

  // 主标语
  .hero-text {
    margin-bottom: 40px;

    h2 {
      font-size: 36px;
      font-weight: 700;
      line-height: 1.3;
      margin: 0 0 16px 0;
      letter-spacing: -1px;

      .gradient-text {
        background: linear-gradient(135deg, #fef08a, #fbbf24, #f472b6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    p {
      font-size: 15px;
      line-height: 1.7;
      opacity: 0.8;
      margin: 0;
      max-width: 420px;
    }
  }

  // 特性列表
  .feature-list {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-bottom: 40px;
  }

  .feature-item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.12);
      transform: translateX(4px);
    }
  }

  .feature-badge {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    svg {
      width: 20px;
      height: 20px;
    }
  }

  .feature-info {
    h4 {
      font-size: 14px;
      font-weight: 600;
      margin: 0 0 3px 0;
    }

    p {
      font-size: 12px;
      opacity: 0.7;
      margin: 0;
    }
  }

  // 统计数据
  .stats-row {
    display: flex;
    align-items: center;
    padding: 20px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .stat-item {
    flex: 1;
    text-align: center;

    .stat-value {
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 11px;
      opacity: 0.7;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  }

  .stat-divider {
    width: 1px;
    height: 32px;
    background: rgba(255, 255, 255, 0.15);
  }

  // 装饰线条
  .deco-lines {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;

    .line {
      position: absolute;
      background: rgba(255, 255, 255, 0.08);
      border-radius: 2px;

      &.line-1 {
        width: 2px;
        height: 120px;
        top: 15%;
        right: 20%;
        transform: rotate(45deg);
      }

      &.line-2 {
        width: 2px;
        height: 80px;
        bottom: 20%;
        right: 15%;
        transform: rotate(-30deg);
      }

      &.line-3 {
        width: 60px;
        height: 2px;
        top: 30%;
        left: 10%;
      }
    }
  }

  // 右侧表单面板
  .form-panel {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    position: relative;
  }

  .form-card {
    width: 100%;
    max-width: 440px;
    padding: 44px 40px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 24px;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.6) inset,
      0 8px 32px -12px rgba(99, 102, 241, 0.15),
      0 32px 64px -32px rgba(0, 0, 0, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.8);
    position: relative;
    animation: cardFloat 6s ease-in-out infinite;
  }

  @keyframes cardFloat {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  // 表单卡片光效
  .form-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.3), transparent);
    border-radius: 24px 24px 0 0;
  }

  // 表单头部
  .form-header {
    margin-bottom: 32px;
  }

  .form-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    background: rgba(99, 102, 241, 0.08);
    border-radius: 20px;
    margin-bottom: 16px;

    .badge-dot {
      width: 6px;
      height: 6px;
      background: #6366f1;
      border-radius: 50%;
      animation: pulse 2s ease-in-out infinite;
    }

    span {
      font-size: 12px;
      font-weight: 500;
      color: #6366f1;
    }
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.6;
      transform: scale(1.2);
    }
  }

  .form-header h2 {
    font-size: 26px;
    font-weight: 700;
    color: #0f172a;
    margin: 0 0 8px 0;
    letter-spacing: -0.5px;
  }

  .form-header p {
    font-size: 14px;
    color: #64748b;
    margin: 0;
  }

  // 表单样式
  .login-form {
    .input-group {
      margin-bottom: 4px;
    }

    .input-label {
      display: block;
      margin-bottom: 8px;

      .label-text {
        font-size: 13px;
        font-weight: 600;
        color: #1e293b;
        letter-spacing: 0.2px;
      }
    }

    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;

      .input-prefix {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1;
        color: #94a3b8;
        display: flex;
        align-items: center;
        transition: color 0.2s ease;

        svg {
          width: 18px;
          height: 18px;
        }
      }
    }

    .form-select,
    .form-input {
      width: 100%;

      :deep(.el-select__wrapper),
      :deep(.el-input__wrapper) {
        height: 48px !important;
        border-radius: 12px !important;
        box-shadow: 0 0 0 1px #e2e8f0 inset !important;
        background: #f8fafc !important;
        padding: 0 16px !important;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;

        &:hover {
          box-shadow: 0 0 0 1px #6366f1 inset !important;
          background: #ffffff !important;
        }
      }

      :deep(.el-input__wrapper.is-focus) {
        box-shadow:
          0 0 0 3px rgba(99, 102, 241, 0.12),
          0 0 0 1px #6366f1 inset !important;
        background: #ffffff !important;
      }

      :deep(.el-input__inner) {
        padding-left: 4px !important;
        font-size: 14px !important;
      }
    }

    .form-input {
      :deep(.el-input__wrapper) {
        padding-left: 48px !important;
      }

      &:focus-within {
        .input-prefix {
          color: #6366f1;
        }
      }

      :deep(.el-input__prefix) {
        display: none;
      }
    }
  }

  // 滑动验证
  .verify-section {
    margin-bottom: 20px;

    .drag-verify-wrap {
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid transparent;
      transition: all 0.2s ease;

      &.error {
        border-color: #ef4444;
      }
    }

    .verify-error {
      color: #ef4444;
      font-size: 12px;
      margin: 6px 0 0 0;
    }
  }

  // 表单选项
  .form-options {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .checkbox-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    font-size: 13px;
    color: #64748b;
  }

  .forgot-link {
    font-size: 13px;
    color: #6366f1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s ease;

    &:hover {
      color: #4f46e5;
    }
  }

  // 登录按钮
  .login-btn {
    width: 100%;
    height: 50px !important;
    font-size: 15px !important;
    font-weight: 600 !important;
    border-radius: 12px !important;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%) !important;
    background-size: 200% 200% !important;
    background-position: 0% 50% !important;
    border: none !important;
    box-shadow:
      0 4px 16px rgba(99, 102, 241, 0.3),
      0 0 0 1px rgba(255, 255, 255, 0.1) inset !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: left 0.5s ease;
    }

    &:hover {
      transform: translateY(-2px);
      background-position: 100% 50% !important;
      box-shadow:
        0 10px 30px rgba(99, 102, 241, 0.4),
        0 0 0 1px rgba(255, 255, 255, 0.15) inset !important;
    }

    &:hover::before {
      left: 100%;
    }

    &:active {
      transform: translateY(0);
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 1;
    }

    svg {
      width: 18px;
      height: 18px;
      margin-left: 6px;
      transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    &:hover svg {
      transform: translateX(4px);
    }
  }

  // 分隔线
  .form-divider {
    display: flex;
    align-items: center;
    margin: 24px 0;

    &::before,
    &::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #e2e8f0;
    }

    span {
      padding: 0 16px;
      font-size: 12px;
      color: #94a3b8;
    }
  }

  // 社交登录
  .social-login {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-bottom: 24px;
  }

  .social-btn {
    width: 44px;
    height: 44px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    background: #f8fafc;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    color: #64748b;

    &:hover {
      background: #ffffff;
      border-color: #6366f1;
      color: #6366f1;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.15);
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }

  // 底部
  .form-footer {
    text-align: center;
    font-size: 13px;
    color: #64748b;
  }

  .register-link {
    color: #6366f1;
    text-decoration: none;
    font-weight: 600;
    margin-left: 4px;
    transition: color 0.2s ease;

    &:hover {
      color: #4f46e5;
    }
  }

  // 版权信息
  .copyright {
    margin-top: 24px;
    text-align: center;

    p {
      font-size: 12px;
      color: #94a3b8;
      margin: 0;
    }
  }

  // 响应式
  @media (max-width: 1024px) {
    .brand-panel {
      display: none;
    }

    .login-container {
      justify-content: center;
    }

    .form-panel {
      flex: none;
      width: 100%;
      max-width: 420px;
    }
  }

  @media (max-width: 480px) {
    .login-container {
      padding: 16px;
    }

    .form-card {
      padding: 28px 24px;
    }

    .form-header h2 {
      font-size: 22px;
    }
  }

  // 暗黑模式
  .dark .login-page {
    background: #0f172a;
  }

  .dark {
    .bg-grid {
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    }

    .form-card {
      background: #1e293b;
      border-color: #334155;
      box-shadow:
        0 4px 24px -8px rgba(0, 0, 0, 0.4),
        0 24px 48px -24px rgba(0, 0, 0, 0.6);
    }

    .form-header h2 {
      color: #f1f5f9;
    }

    .form-header p {
      color: #94a3b8;
    }

    .login-form {
      .input-label .label-text {
        color: #cbd5e1;
      }

      .form-select,
      .form-input {
        :deep(.el-select__wrapper),
        :deep(.el-input__wrapper) {
          box-shadow: 0 0 0 1px #334155 inset !important;
          background: #0f172a !important;

          &:hover {
            box-shadow: 0 0 0 1px #6366f1 inset !important;
          }
        }

        :deep(.el-input__wrapper.is-focus) {
          box-shadow:
            0 0 0 2px rgba(99, 102, 241, 0.25),
            0 0 0 1px #6366f1 inset !important;
        }
      }
    }

    .checkbox-wrap {
      color: #94a3b8;
    }

    .form-divider {
      &::before,
      &::after {
        background: #334155;
      }

      span {
        color: #64748b;
      }
    }

    .social-btn {
      background: #1e293b;
      border-color: #334155;
      color: #94a3b8;

      &:hover {
        background: #0f172a;
      }
    }

    .form-footer {
      color: #94a3b8;
    }

    .copyright p {
      color: #64748b;
    }
  }
</style>
