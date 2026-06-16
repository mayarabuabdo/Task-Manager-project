using Task_Manager.DTO;

namespace Task_Manager.Services
{
  public interface IPriorityService
  {
    Task<APIResponse> getPriority();
  }
}