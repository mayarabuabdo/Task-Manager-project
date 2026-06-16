namespace Task_Manager.DTO
{
  public class APIResponse
  {
    public int StatusCode { get; set; }
    public bool Success { get; set; }
    public object Data { get; set; }
    public string Error { get; set; } 
  }
}
