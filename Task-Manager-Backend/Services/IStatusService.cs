using Task_Manager.DTO;

namespace Task_Manager.Services
{
  public interface IStatusService
  {
    Task<APIResponse> getStatus();
  }
}