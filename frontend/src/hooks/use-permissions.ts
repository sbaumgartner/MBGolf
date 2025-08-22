import { useAppStore } from '@/store/app-store'
import { Permission, ROLE_PERMISSIONS } from '@/types/auth'

export function usePermissions() {
  const { user, role } = useAppStore()

  const hasPermission = (permission: Permission): boolean => {
    if (!user || !role) return false
    
    const rolePermissions = ROLE_PERMISSIONS[role] as readonly Permission[]
    return rolePermissions.includes(permission)
  }

  const hasAnyPermission = (permissions: Permission[]): boolean => {
    return permissions.some(permission => hasPermission(permission))
  }

  const hasAllPermissions = (permissions: Permission[]): boolean => {
    return permissions.every(permission => hasPermission(permission))
  }

  const canViewAllPlayGroups = () => hasPermission('view_all_playgroups')
  const canManageUsers = () => hasPermission('manage_users')
  const canAssignRoles = () => hasPermission('assign_roles')
  const canCreateEvents = () => hasPermission('create_events')
  const canManagePlayGroupMembers = () => hasPermission('manage_playgroup_members')
  const canAddCourses = () => hasPermission('add_courses')
  const canManageEvents = () => hasPermission('manage_events')
  const canRegisterForEvents = () => hasPermission('register_for_events')
  const canSubmitScores = () => hasPermission('submit_scores')
  const canViewResults = () => hasPermission('view_results')

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    canViewAllPlayGroups,
    canManageUsers,
    canAssignRoles,
    canCreateEvents,
    canManagePlayGroupMembers,
    canAddCourses,
    canManageEvents,
    canRegisterForEvents,
    canSubmitScores,
    canViewResults
  }
}